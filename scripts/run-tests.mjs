#!/usr/bin/env node
/**
 * Unified monorepo test runner for unit & e2e tests across all packages.
 *
 * Usage:
 *   node scripts/run-tests.mjs [options] [pkg...]
 *
 * Options:
 *   --type=unit|e2e|all   Which test suite(s) to run (default: all)
 *   --pkg=<a,b>           Filter packages by folder name or package.json name (e.g. cache,@bts-soft/common)
 *   --local               Prefer test:e2e:local over test:e2e when available
 *   --fail-fast           Stop immediately after the first failed suite
 *   --verbose             Stream full test output live while running
 *   --report=<file>       Write full JSON results report to a file
 *   --dry-run             Show what would be executed without running tests
 *   -h, --help            Show this help message
 *
 * Examples:
 *   pnpm test:all
 *   pnpm test:unit
 *   pnpm test:e2e
 *   pnpm test:e2e:local
 *   node scripts/run-tests.mjs --pkg=cache --type=unit
 *   node scripts/run-tests.mjs validation upload --report=test-report.json
 */

import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PACKAGES_DIR = path.join(ROOT_DIR, 'packages');

const ANSI_RE = /\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])/g;
const stripAnsi = (str) => str.replace(ANSI_RE, '');

const useColor = process.stdout.isTTY && !process.env.NO_COLOR;
const c = {
  reset: useColor ? '\x1b[0m' : '',
  bold: useColor ? '\x1b[1m' : '',
  dim: useColor ? '\x1b[2m' : '',
  red: useColor ? '\x1b[31m' : '',
  green: useColor ? '\x1b[32m' : '',
  yellow: useColor ? '\x1b[33m' : '',
  cyan: useColor ? '\x1b[36m' : '',
  gray: useColor ? '\x1b[90m' : '',
};

function printHelp() {
  console.log(`
${c.bold}Unified Monorepo Test Runner${c.reset}

Usage:
  node scripts/run-tests.mjs [options] [pkg...]

Options:
  --type=unit|e2e|all   Which test suite(s) to run (default: all)
  --pkg=<a,b>           Filter packages by folder name or package.json name
  --local               Prefer test:e2e:local over test:e2e when available
  --fail-fast           Stop immediately after the first failed suite
  --verbose             Stream full test output live while running
  --report=<file>       Write full JSON results report to a file
  --dry-run             Show what would be executed without running tests
  -h, --help            Show this help message

Examples:
  pnpm test:all
  pnpm test:unit
  pnpm test:e2e
  pnpm test:e2e:local
  node scripts/run-tests.mjs --pkg=cache,validation --type=unit
  node scripts/run-tests.mjs --type=all --report=test-report.json
`);
}

function parseArgs(argv) {
  const opts = {
    type: 'all',
    packages: [],
    local: false,
    failFast: false,
    verbose: false,
    dryRun: false,
    report: null,
    help: false,
  };

  for (const arg of argv) {
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--local') {
      opts.local = true;
    } else if (arg === '--fail-fast') {
      opts.failFast = true;
    } else if (arg === '--verbose' || arg === '-v') {
      opts.verbose = true;
    } else if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg.startsWith('--type=')) {
      const value = arg.slice('--type='.length).toLowerCase();
      if (!['unit', 'e2e', 'all'].includes(value)) {
        throw new Error(`Invalid --type value "${value}". Use unit, e2e, or all.`);
      }
      opts.type = value;
    } else if (arg.startsWith('--pkg=')) {
      const raw = arg.slice('--pkg='.length);
      opts.packages.push(
        ...raw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      );
    } else if (arg.startsWith('--report=')) {
      opts.report = arg.slice('--report='.length).trim() || null;
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      opts.packages.push(arg.trim());
    }
  }

  return opts;
}

function discoverPackages() {
  if (!fs.existsSync(PACKAGES_DIR)) {
    throw new Error(`Packages directory not found: ${PACKAGES_DIR}`);
  }

  const entries = fs.readdirSync(PACKAGES_DIR, { withFileTypes: true });
  const packages = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const dir = path.join(PACKAGES_DIR, entry.name);
    const pkgJsonPath = path.join(dir, 'package.json');
    if (!fs.existsSync(pkgJsonPath)) continue;

    const raw = fs.readFileSync(pkgJsonPath, 'utf8').replace(/^\uFEFF/, '');
    const pkgJson = JSON.parse(raw);
    packages.push({
      folder: entry.name,
      name: pkgJson.name || entry.name,
      dir,
      scripts: pkgJson.scripts || {},
    });
  }

  return packages.sort((a, b) => a.name.localeCompare(b.name));
}

function matchesPackageFilter(pkg, filters) {
  if (filters.length === 0) return true;
  const folderLower = pkg.folder.toLowerCase();
  const nameLower = pkg.name.toLowerCase();
  const shortName = nameLower.includes('/') ? nameLower.split('/').pop() : nameLower;

  return filters.some((f) => {
    const fl = f.toLowerCase();
    return fl === folderLower || fl === nameLower || fl === shortName;
  });
}

function formatDuration(ms) {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

function resolvePnpmCommand() {
  const candidates = [];

  if (process.env.PNPM) {
    candidates.push(process.env.PNPM);
  }

  candidates.push('pnpm');

  if (process.platform === 'win32') {
    if (process.env.APPDATA) {
      candidates.push(path.join(process.env.APPDATA, 'npm', 'pnpm.cmd'));
    }
    if (process.env.LOCALAPPDATA) {
      candidates.push(path.join(process.env.LOCALAPPDATA, 'pnpm', 'pnpm.exe'));
      candidates.push(path.join(process.env.LOCALAPPDATA, 'pnpm', 'pnpm.cmd'));
    }
    if (process.env.USERPROFILE) {
      candidates.push(path.join(process.env.USERPROFILE, '.local', 'share', 'pnpm', 'pnpm.exe'));
      candidates.push(path.join(process.env.USERPROFILE, '.local', 'share', 'pnpm', 'pnpm.cmd'));
    }
    candidates.push('C:\\Program Files\\nodejs\\pnpm.cmd');
  }

  const seen = new Set();
  for (const candidate of candidates) {
    if (!candidate || seen.has(candidate)) continue;
    seen.add(candidate);

    if (candidate !== 'pnpm' && !fs.existsSync(candidate)) continue;

    const probeCmd =
      process.platform === 'win32'
        ? `"${candidate}" --version`
        : `${candidate} --version`;
    const probe = spawnSync(probeCmd, {
      shell: true,
      stdio: 'ignore',
    });
    if (probe.status === 0) {
      return candidate;
    }
  }

  const corepackProbe = spawnSync('corepack pnpm --version', {
    shell: true,
    stdio: 'ignore',
  });
  if (corepackProbe.status === 0) {
    return 'corepack pnpm';
  }

  return null;
}

function quoteArg(arg) {
  if (/[\s"&|<>^()]/.test(arg)) {
    return `"${arg.replace(/"/g, '\\"')}"`;
  }
  return arg;
}

function runCommand(cmd, args, { cwd, verbose }) {
  return new Promise((resolve) => {
    const startedAt = Date.now();
    let stdout = '';
    let stderr = '';

    const fullCmd = [cmd, ...args].map((part, idx) => (idx === 0 && part.includes(' ') && !part.startsWith('corepack ') ? `"${part}"` : quoteArg(part))).join(' ');

    const child = spawn(fullCmd, {
      cwd,
      shell: true,
      env: { ...process.env, FORCE_COLOR: useColor ? '1' : '0' },
      stdio: ['ignore', 'pipe', 'pipe'],
    });

    child.stdout.on('data', (chunk) => {
      const text = chunk.toString();
      stdout += text;
      if (verbose) process.stdout.write(text);
    });

    child.stderr.on('data', (chunk) => {
      const text = chunk.toString();
      stderr += text;
      if (verbose) process.stderr.write(text);
    });

    child.on('error', (err) => {
      resolve({
        exitCode: 1,
        stdout,
        stderr: stderr + `\n${err.message}`,
        durationMs: Date.now() - startedAt,
      });
    });

    child.on('close', (code) => {
      resolve({
        exitCode: code ?? 1,
        stdout,
        stderr,
        durationMs: Date.now() - startedAt,
      });
    });
  });
}

/**
 * Extracts structured failure details from Vitest output (and falls back cleanly
 * for Docker / TypeScript / setup / non-Vitest failures).
 */
function parseTestFailures(rawOutput) {
  const clean = stripAnsi(rawOutput).replace(/\r\n/g, '\n');
  const lines = clean.split('\n');

  const stats = {};
  for (const line of lines) {
    const trimmed = line.trim();
    const filesMatch = trimmed.match(/^Test Files\s+(.+)$/);
    if (filesMatch) stats.testFiles = filesMatch[1].trim();
    const testsMatch = trimmed.match(/^Tests\s+(.+)$/);
    if (testsMatch) stats.tests = testsMatch[1].trim();
  }

  const failures = [];
  const failHeaderRe = /^\s*FAIL\s+(.+)$/;
  const locationRe = /(?:❯\s*|at\s+.*?\()([^\s()]+?\.(?:ts|mts|cts|js|mjs|cjs):\d+:\d+)\)?/;
  const errorLineRe =
    /^(AssertionError|Error|TypeError|ReferenceError|SyntaxError|RangeError|ExpectError|TimeoutError|FAIL\b|ENOENT|ECONNREFUSED|Cannot find module)/;

  let i = 0;
  while (i < lines.length) {
    const match = lines[i].match(failHeaderRe);
    if (!match) {
      i += 1;
      continue;
    }

    const title = match[1].trim();
    const bodyLines = [];
    let location = null;
    let j = i + 1;

    while (j < lines.length) {
      const next = lines[j];
      if (
        failHeaderRe.test(next) ||
        /^\s*(?:⎯{5,}|Test Files\s+|Tests\s+|Start at\s+|Duration\s+)/.test(next)
      ) {
        break;
      }

      if (!location) {
        const locMatch = next.match(locationRe);
        if (locMatch) location = locMatch[1];
      }

      if (next.trim().length > 0) {
        bodyLines.push(next.trimEnd());
      }
      j += 1;
    }

    const errorMessages = bodyLines
      .map((l) => l.trim())
      .filter((l) => errorLineRe.test(l) || l.startsWith('Expected') || l.startsWith('Received') || l.startsWith('→'))
      .slice(0, 6);

    const snippet =
      errorMessages.length > 0 ? errorMessages : bodyLines.slice(0, 8);

    failures.push({
      title,
      location,
      details: snippet,
    });

    i = j;
  }

  // Deduplicate identical failures (Vitest can print the same header twice in some reporters)
  const seen = new Set();
  const uniqueFailures = failures.filter((f) => {
    const key = `${f.title}|${f.location || ''}|${f.details[0] || ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // Fallback snippet for non-Vitest errors (e.g. Docker Compose, TS build, missing binary)
  let fallbackLines = [];
  if (uniqueFailures.length === 0) {
    const nonEmpty = lines.map((l) => l.trimEnd()).filter((l) => l.trim().length > 0);
    const interesting = nonEmpty.filter((l) =>
      /(error|fail|cannot|not found|denied|refused|timeout|exception|exit code)/i.test(l),
    );
    fallbackLines = (interesting.length > 0 ? interesting : nonEmpty).slice(-12);
  }

  return {
    stats,
    failures: uniqueFailures,
    fallbackLines,
  };
}

function getStatusBadge(status) {
  switch (status) {
    case 'passed':
      return `${c.green}PASS${c.reset}`;
    case 'failed':
      return `${c.red}FAIL${c.reset}`;
    case 'skipped':
      return `${c.yellow}SKIP${c.reset}`;
    case 'dry-run':
      return `${c.cyan}PLAN${c.reset}`;
    default:
      return status.toUpperCase();
  }
}

function padRight(str, len) {
  const plainLen = stripAnsi(str).length;
  return str + ' '.repeat(Math.max(0, len - plainLen));
}

function printSummaryTable(results) {
  const nameWidth = Math.max(12, ...results.map((r) => r.packageName.length)) + 2;
  const colWidth = 14;

  console.log(`\n${c.bold}==================== TEST SUMMARY ====================${c.reset}`);
  console.log(
    padRight(`${c.bold}Package${c.reset}`, nameWidth) +
      padRight(`${c.bold}Unit${c.reset}`, colWidth) +
      padRight(`${c.bold}E2E${c.reset}`, colWidth) +
      `${c.bold}Duration${c.reset}`,
  );
  console.log('-'.repeat(nameWidth + colWidth * 2 + 12));

  for (const r of results) {
    const unitStr = r.unit ? getStatusBadge(r.unit.status) : `${c.gray}-${c.reset}`;
    const e2eStr = r.e2e ? getStatusBadge(r.e2e.status) : `${c.gray}-${c.reset}`;
    const totalMs = (r.unit?.durationMs || 0) + (r.e2e?.durationMs || 0);
    console.log(
      padRight(r.packageName, nameWidth) +
        padRight(unitStr, colWidth) +
        padRight(e2eStr, colWidth) +
        formatDuration(totalMs),
    );
  }
}

function printErrorReport(failedSuites) {
  console.log(`\n${c.red}${c.bold}==================== ERROR DETAILS (${failedSuites.length}) ====================${c.reset}`);

  for (const suite of failedSuites) {
    const relativeDir = path.relative(ROOT_DIR, suite.packageDir);
    console.log(
      `\n${c.red}${c.bold}✖ ${suite.packageName}${c.reset} ${c.gray}[${suite.type}]${c.reset} ${c.dim}(${relativeDir})${c.reset}`,
    );
    console.log(`  ${c.dim}Command:${c.reset} ${suite.command}`);
    console.log(`  ${c.dim}Exit code:${c.reset} ${suite.exitCode} | ${c.dim}Duration:${c.reset} ${formatDuration(suite.durationMs)}`);

    if (suite.parsed.stats.testFiles || suite.parsed.stats.tests) {
      const parts = [];
      if (suite.parsed.stats.testFiles) parts.push(`Files: ${suite.parsed.stats.testFiles}`);
      if (suite.parsed.stats.tests) parts.push(`Tests: ${suite.parsed.stats.tests}`);
      console.log(`  ${c.dim}Stats:${c.reset} ${parts.join(' | ')}`);
    }

    if (suite.parsed.failures.length > 0) {
      console.log(`  ${c.bold}Failed tests (${suite.parsed.failures.length}):${c.reset}`);
      for (const f of suite.parsed.failures) {
        console.log(`    ${c.red}• ${f.title}${c.reset}`);
        if (f.location) {
          console.log(`      ${c.cyan}at ${path.join(relativeDir, f.location).replace(/\\/g, '/')}${c.reset}`);
        }
        for (const line of f.details) {
          console.log(`      ${c.dim}${line}${c.reset}`);
        }
      }
    } else if (suite.parsed.fallbackLines.length > 0) {
      console.log(`  ${c.bold}Error output:${c.reset}`);
      for (const line of suite.parsed.fallbackLines) {
        console.log(`    ${c.dim}${line}${c.reset}`);
      }
    }
  }
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`${c.red}Error:${c.reset} ${err.message}`);
    process.exit(1);
  }

  if (opts.help) {
    printHelp();
    process.exit(0);
  }

  const pnpmCmd = opts.dryRun ? (process.env.PNPM || 'pnpm') : resolvePnpmCommand();
  if (!pnpmCmd) {
    console.error(
      `${c.red}Error:${c.reset} Could not locate "pnpm". Add pnpm to your PATH, enable Corepack ("corepack enable"), or set PNPM=<path-to-pnpm>.`,
    );
    process.exit(1);
  }

  if (!opts.dryRun && pnpmCmd !== 'pnpm') {
    console.log(`${c.dim}Using pnpm: ${pnpmCmd}${c.reset}\n`);
  }

  const allPackages = discoverPackages();
  const targetPackages = allPackages.filter((p) => matchesPackageFilter(p, opts.packages));

  if (targetPackages.length === 0) {
    console.error(
      `${c.red}No matching packages found.${c.reset} Available: ${allPackages.map((p) => p.folder).join(', ')}`,
    );
    process.exit(1);
  }

  const typesToRun = opts.type === 'all' ? ['unit', 'e2e'] : [opts.type];
  const startedAt = Date.now();
  const results = [];
  const failedSuites = [];
  let aborted = false;

  console.log(
    `${c.bold}Running ${typesToRun.join(' + ')} tests across ${targetPackages.length} package(s)${opts.local ? ' (local e2e mode)' : ''}...${c.reset}\n`,
  );

  for (const pkg of targetPackages) {
    const pkgResult = {
      packageName: pkg.name,
      folder: pkg.folder,
      packageDir: pkg.dir,
      unit: null,
      e2e: null,
    };

    for (const type of typesToRun) {
      if (aborted) break;

      let scriptName = null;
      if (type === 'unit') {
        scriptName = pkg.scripts.test ? 'test' : null;
      } else {
        if (opts.local && pkg.scripts['test:e2e:local']) {
          scriptName = 'test:e2e:local';
        } else if (pkg.scripts['test:e2e']) {
          scriptName = 'test:e2e';
        }
      }

      if (!scriptName) {
        const reason = type === 'unit' ? 'no "test" script' : 'no "test:e2e" script';
        console.log(`${c.yellow}[SKIP]${c.reset} ${pkg.name} (${type}) — ${reason}`);
        pkgResult[type] = { status: 'skipped', reason, durationMs: 0 };
        continue;
      }

      const command = `pnpm --filter ${pkg.name} run ${scriptName}`;

      if (opts.dryRun) {
        console.log(`${c.cyan}[PLAN]${c.reset} ${pkg.name} (${type}) -> ${command}`);
        pkgResult[type] = { status: 'dry-run', command, durationMs: 0 };
        continue;
      }

      console.log(`${c.cyan}[RUN ]${c.reset} ${pkg.name} (${type}) -> ${c.dim}${scriptName}${c.reset}`);
      const res = await runCommand(pnpmCmd, ['--filter', pkg.name, 'run', scriptName], {
        cwd: ROOT_DIR,
        verbose: opts.verbose,
      });

      const combinedOutput = `${res.stdout}\n${res.stderr}`;
      const parsed = parseTestFailures(combinedOutput);

      if (res.exitCode === 0) {
        const statsSuffix = parsed.stats.tests ? ` — ${parsed.stats.tests}` : '';
        console.log(
          `${c.green}[PASS]${c.reset} ${pkg.name} (${type}) in ${formatDuration(res.durationMs)}${statsSuffix}`,
        );
        pkgResult[type] = {
          status: 'passed',
          command,
          exitCode: 0,
          durationMs: res.durationMs,
          stats: parsed.stats,
        };
      } else {
        const failCount = parsed.failures.length;
        const countSuffix = failCount > 0 ? ` — ${failCount} failure(s)` : '';
        console.log(
          `${c.red}[FAIL]${c.reset} ${pkg.name} (${type}) in ${formatDuration(res.durationMs)}${countSuffix}`,
        );

        const failureRecord = {
          packageName: pkg.name,
          packageDir: pkg.dir,
          type,
          status: 'failed',
          command,
          exitCode: res.exitCode,
          durationMs: res.durationMs,
          parsed,
        };
        pkgResult[type] = failureRecord;
        failedSuites.push(failureRecord);

        if (opts.failFast) {
          console.log(`${c.yellow}Stopping early due to --fail-fast.${c.reset}`);
          aborted = true;
        }
      }
    }

    results.push(pkgResult);
  }

  printSummaryTable(results);

  const totalDurationMs = Date.now() - startedAt;
  const passedCount = results.reduce(
    (acc, r) => acc + (r.unit?.status === 'passed' ? 1 : 0) + (r.e2e?.status === 'passed' ? 1 : 0),
    0,
  );
  const skippedCount = results.reduce(
    (acc, r) => acc + (r.unit?.status === 'skipped' ? 1 : 0) + (r.e2e?.status === 'skipped' ? 1 : 0),
    0,
  );

  console.log(
    `\n${c.bold}Total:${c.reset} ${c.green}${passedCount} passed${c.reset}, ${c.red}${failedSuites.length} failed${c.reset}, ${c.yellow}${skippedCount} skipped${c.reset} | Time: ${formatDuration(totalDurationMs)}`,
  );

  if (failedSuites.length > 0) {
    printErrorReport(failedSuites);
  } else if (!opts.dryRun) {
    console.log(`\n${c.green}${c.bold}All executed test suites passed!${c.reset}`);
  }

  if (opts.report) {
    const reportPath = path.resolve(ROOT_DIR, opts.report);
    fs.writeFileSync(
      reportPath,
      JSON.stringify(
        {
          generatedAt: new Date().toISOString(),
          options: opts,
          totalDurationMs,
          summary: {
            passed: passedCount,
            failed: failedSuites.length,
            skipped: skippedCount,
          },
          results,
        },
        null,
        2,
      ),
      'utf8',
    );
    console.log(`\n${c.cyan}Report saved to:${c.reset} ${reportPath}`);
  }

  process.exit(failedSuites.length > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error(`${c.red}Unexpected error:${c.reset}`, err);
  process.exit(1);
});
