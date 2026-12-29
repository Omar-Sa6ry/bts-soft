# ============================================================================
# BTS Software Monorepo — Makefile
# Cross-platform GNU Make targets (works on Windows cmd.exe, macOS, and Linux)
#
# Usage:
#   make help
#   make build
#   make test
#   make test-pkg PKG=cache TYPE=unit
#   make docker-common-up
#   make publish-dry-run PKG=validation
# ============================================================================

NODE           ?= node
NPM            ?= npm
ifeq ($(OS),Windows_NT)
  WIN_PNPM := $(firstword $(wildcard $(subst \,/,$(APPDATA))/npm/pnpm.cmd $(subst \,/,$(LOCALAPPDATA))/pnpm/pnpm.exe $(subst \,/,$(LOCALAPPDATA))/pnpm/pnpm.cmd))
  PNPM     ?= $(if $(WIN_PNPM),$(WIN_PNPM),pnpm)
else
  PNPM     ?= pnpm
endif
DOCKER_COMPOSE ?= docker-compose
GIT            ?= git

PKG            ?= cache
TYPE           ?= all
REPORT         ?= test-report.json

CACHE_COMPOSE         := packages/cache/docker-compose.e2e.yml
COMMON_COMPOSE        := packages/common/docker-compose.test.yml
NOTIFICATIONS_COMPOSE := packages/notifications/docker-compose.e2e.yml

PACKAGES_ORDER := cache common validation notifications upload core
TEST_PACKAGES  := common validation cache notifications upload

.DEFAULT_GOAL := help

.PHONY: help info packages versions \
        install install-ci install-frozen setup update-deps update-upload \
        build build-all rebuild build-cache build-common build-validation \
        build-notifications build-upload build-core build-pkg typecheck \
        test test-all test-unit test-unit-ci test-e2e test-e2e-local \
        test-report test-unit-report test-e2e-report test-dry-run \
        test-pkg test-pkg-local \
        test-cache test-cache-e2e test-cache-e2e-local test-cache-watch test-cache-cov \
        test-common test-common-unit-ci test-common-e2e test-common-all test-common-watch test-common-cov \
        test-validation test-validation-e2e test-validation-watch test-validation-cov \
        test-notifications test-notifications-e2e test-notifications-e2e-local test-notifications-watch test-notifications-cov \
        test-upload test-upload-e2e test-upload-watch test-upload-cov \
        docker-up docker-down docker-ps \
        docker-cache-up docker-cache-down docker-cache-logs \
        docker-common-up docker-common-down docker-common-logs \
        docker-notifications-up docker-notifications-down docker-notifications-logs \
        clean clean-coverage clean-reports clean-pkg clean-all clean-node-modules \
        ci check verify \
        publish-dry-run publish-all-dry-run publish-pkg publish-all publish-root \
        outdated audit \
        git-status git-log git-diff

# ----------------------------------------------------------------------------
# Help & Info
# ----------------------------------------------------------------------------

help:
	@$(NODE) -e "console.log('\nBTS Software Monorepo - Available Make Targets\n\n\
  [Info]\n\
    help                     Show this help message\n\
    info                     Show tool versions (Node, pnpm, Docker, Git)\n\
    packages                 List all workspace packages with versions\n\
    versions                 Show root + all package versions\n\n\
  [Install & Setup]\n\
    install                  Install dependencies (pnpm install)\n\
    install-ci               Install dependencies using exact CI flags\n\
    install-frozen           Install dependencies with frozen lockfile\n\
    setup                    Install dependencies and build all packages\n\
    update-deps              Update workspace dependencies\n\
    update-upload            Run ncu minor update in @bts-soft/upload\n\n\
  [Build]\n\
    build / build-all        Build all packages in dependency order\n\
    rebuild                  Clean and rebuild all packages\n\
    build-<pkg>              Build one package (cache|common|validation|notifications|upload|core)\n\
    build-pkg PKG=<name>     Build a specific package by folder name\n\
    typecheck                Run tsc --noEmit across all packages\n\n\
  [Tests - Unified Runner]\n\
    test / test-all          Run all unit + e2e tests across all packages\n\
    test-unit                Run unit tests across all packages\n\
    test-unit-ci             Run unit tests without Docker (matches CI)\n\
    test-e2e                 Run e2e tests across all packages (Docker)\n\
    test-e2e-local           Run e2e tests locally (no Docker where supported)\n\
    test-report              Run all tests and save JSON report (REPORT=...)\n\
    test-unit-report         Run unit tests and save JSON report\n\
    test-e2e-report          Run e2e tests and save JSON report\n\
    test-dry-run             Preview unified test runner plan\n\
    test-pkg PKG=<> TYPE=<>  Run tests for one package (TYPE=all|unit|e2e)\n\
    test-pkg-local PKG=<>    Run local e2e tests for one package\n\n\
  [Tests - Per Package]\n\
    test-cache[-e2e|-e2e-local|-watch|-cov]\n\
    test-common[-unit-ci|-e2e|-all|-watch|-cov]\n\
    test-validation[-e2e|-watch|-cov]\n\
    test-notifications[-e2e|-e2e-local|-watch|-cov]\n\
    test-upload[-e2e|-watch|-cov]\n\n\
  [Docker Services]\n\
    docker-up                Start common (Postgres/Mongo) + Redis e2e (6380)\n\
    docker-down              Stop all test/e2e docker-compose stacks\n\
    docker-ps                Show status of all test/e2e containers\n\
    docker-cache-up|down|logs\n\
    docker-common-up|down|logs\n\
    docker-notifications-up|down|logs\n\n\
  [Clean]\n\
    clean                    Remove dist and tsconfig.tsbuildinfo in all packages\n\
    clean-coverage           Remove coverage directories in all packages\n\
    clean-reports            Remove test-report*.json files\n\
    clean-pkg PKG=<name>     Clean dist/tsbuildinfo/coverage for one package\n\
    clean-all                Clean dist, tsbuildinfo, coverage, and reports\n\
    clean-node-modules       Remove root and all package node_modules\n\n\
  [CI & Verification]\n\
    ci                       Run exact CI flow (install-ci + build + test-unit-ci)\n\
    check                    Run typecheck + test-unit-ci\n\
    verify                   Run build + test-unit-ci\n\n\
  [Publish & Audit]\n\
    publish-dry-run PKG=<>   Dry-run npm publish for one package\n\
    publish-all-dry-run      Dry-run npm publish for all packages\n\
    publish-pkg PKG=<>       Publish one package to npm (skips if version exists)\n\
    publish-all              Publish all packages to npm (skips existing versions)\n\
    publish-root             Publish root package to npm (skips if version exists)\n\
    outdated                 Check outdated dependencies across workspace\n\
    audit                    Run pnpm security audit\n\n\
  [Git]\n\
    git-status / git-log / git-diff\n')"

info:
	@$(NODE) -e "const {execSync}=require('child_process');const run=(l,c)=>{try{console.log(l+': '+execSync(c,{stdio:['ignore','pipe','ignore']}).toString().trim().split(/\r?\n/)[0])}catch{console.log(l+': NOT FOUND')}};run('Node','$(NODE) -v');run('npm','$(NPM) -v');run('pnpm','$(PNPM) -v');run('Docker','docker --version');run('Docker Compose','$(DOCKER_COMPOSE) version');run('Git','$(GIT) --version');"

packages:
	@$(NODE) -e "const fs=require('fs'),path=require('path');const dir='packages';for(const e of fs.readdirSync(dir).sort()){const p=path.join(dir,e,'package.json');if(fs.existsSync(p)){const j=JSON.parse(fs.readFileSync(p,'utf8').trim());console.log(e.padEnd(16)+' '+j.name.padEnd(26)+' v'+j.version)}}"

versions:
	@$(NODE) -e "const fs=require('fs'),path=require('path');const r=JSON.parse(fs.readFileSync('package.json','utf8').trim());console.log('(root)'.padEnd(16)+' '+r.name.padEnd(26)+' v'+r.version);for(const e of fs.readdirSync('packages').sort()){const p=path.join('packages',e,'package.json');if(fs.existsSync(p)){const j=JSON.parse(fs.readFileSync(p,'utf8').trim());console.log(e.padEnd(16)+' '+j.name.padEnd(26)+' v'+j.version)}}"

# ----------------------------------------------------------------------------
# Install & Setup
# ----------------------------------------------------------------------------

install:
	$(PNPM) install

install-ci:
	$(PNPM) install --no-frozen-lockfile --config.link-workspace-packages=true

install-frozen:
	$(PNPM) install --frozen-lockfile

setup: install build-all

update-deps:
	$(PNPM) update

update-upload:
	$(PNPM) --filter @bts-soft/upload run update

# ----------------------------------------------------------------------------
# Build
# ----------------------------------------------------------------------------

build: build-all

build-all:
	$(PNPM) run build:all

rebuild: clean build-all

build-cache:
	$(PNPM) --filter @bts-soft/cache run build

build-common:
	$(PNPM) --filter @bts-soft/common run build

build-validation:
	$(PNPM) --filter @bts-soft/validation run build

build-notifications:
	$(PNPM) --filter @bts-soft/notifications run build

build-upload:
	$(PNPM) --filter @bts-soft/upload run build

build-core:
	$(PNPM) --filter @bts-soft/core run build

build-pkg:
	$(PNPM) --filter @bts-soft/$(PKG) run build

typecheck:
	$(PNPM) -r exec tsc --noEmit -p tsconfig.json

# ----------------------------------------------------------------------------
# Tests — Unified Runner (scripts/run-tests.mjs)
# ----------------------------------------------------------------------------

test: test-all

test-all:
	$(NODE) scripts/run-tests.mjs --type=all

test-unit:
	$(NODE) scripts/run-tests.mjs --type=unit

test-unit-ci:
	$(PNPM) --filter @bts-soft/common exec vitest run src
	$(PNPM) --filter @bts-soft/validation run test
	$(PNPM) --filter @bts-soft/cache run test
	$(PNPM) --filter @bts-soft/notifications run test
	$(PNPM) --filter @bts-soft/upload run test

test-e2e:
	$(NODE) scripts/run-tests.mjs --type=e2e

test-e2e-local:
	$(NODE) scripts/run-tests.mjs --type=e2e --local

test-report:
	$(NODE) scripts/run-tests.mjs --type=all --report=$(REPORT)

test-unit-report:
	$(NODE) scripts/run-tests.mjs --type=unit --report=$(REPORT)

test-e2e-report:
	$(NODE) scripts/run-tests.mjs --type=e2e --report=$(REPORT)

test-dry-run:
	$(NODE) scripts/run-tests.mjs --dry-run

test-pkg:
	$(NODE) scripts/run-tests.mjs --pkg=$(PKG) --type=$(TYPE)

test-pkg-local:
	$(NODE) scripts/run-tests.mjs --pkg=$(PKG) --type=e2e --local

# ----------------------------------------------------------------------------
# Tests — Per Package
# ----------------------------------------------------------------------------

# @bts-soft/cache
test-cache:
	$(PNPM) --filter @bts-soft/cache run test

test-cache-e2e:
	$(PNPM) --filter @bts-soft/cache run test:e2e

test-cache-e2e-local:
	$(PNPM) --filter @bts-soft/cache run test:e2e:local

test-cache-watch:
	$(PNPM) --filter @bts-soft/cache run test:watch

test-cache-cov:
	$(PNPM) --filter @bts-soft/cache run test:cov

# @bts-soft/common
test-common:
	$(PNPM) --filter @bts-soft/common run test

test-common-unit-ci:
	$(PNPM) --filter @bts-soft/common exec vitest run src

test-common-e2e:
	$(PNPM) --filter @bts-soft/common run test:e2e

test-common-all:
	$(PNPM) --filter @bts-soft/common run test:all

test-common-watch:
	$(PNPM) --filter @bts-soft/common run test:watch

test-common-cov:
	$(PNPM) --filter @bts-soft/common run test:cov

# @bts-soft/validation
test-validation:
	$(PNPM) --filter @bts-soft/validation run test

test-validation-e2e:
	$(PNPM) --filter @bts-soft/validation run test:e2e

test-validation-watch:
	$(PNPM) --filter @bts-soft/validation run test:watch

test-validation-cov:
	$(PNPM) --filter @bts-soft/validation run test:cov

# @bts-soft/notifications
test-notifications:
	$(PNPM) --filter @bts-soft/notifications run test

test-notifications-e2e:
	$(PNPM) --filter @bts-soft/notifications run test:e2e

test-notifications-e2e-local:
	$(PNPM) --filter @bts-soft/notifications run test:e2e:local

test-notifications-watch:
	$(PNPM) --filter @bts-soft/notifications run test:watch

test-notifications-cov:
	$(PNPM) --filter @bts-soft/notifications run test:cov

# @bts-soft/upload
test-upload:
	$(PNPM) --filter @bts-soft/upload run test

test-upload-e2e:
	$(PNPM) --filter @bts-soft/upload run test:e2e

test-upload-watch:
	$(PNPM) --filter @bts-soft/upload run test:watch

test-upload-cov:
	$(PNPM) --filter @bts-soft/upload run test:cov

# ----------------------------------------------------------------------------
# Docker Services (E2E & Integration Tests)
# Note: cache and notifications both expose redis-e2e on host port 6380.
# ----------------------------------------------------------------------------

docker-up:
	$(DOCKER_COMPOSE) -f $(COMMON_COMPOSE) up -d
	$(DOCKER_COMPOSE) -f $(CACHE_COMPOSE) up -d --wait --wait-timeout 60
	@$(NODE) -e "console.log('Started Postgres (5435), MongoDB (27018), and Redis e2e (6380, shared by cache & notifications).')"

docker-down:
	-$(DOCKER_COMPOSE) -f $(CACHE_COMPOSE) down --remove-orphans
	-$(DOCKER_COMPOSE) -f $(COMMON_COMPOSE) down --remove-orphans
	-$(DOCKER_COMPOSE) -f $(NOTIFICATIONS_COMPOSE) down --remove-orphans

docker-ps:
	@$(NODE) -e "console.log('--- cache ---')"
	-$(DOCKER_COMPOSE) -f $(CACHE_COMPOSE) ps
	@$(NODE) -e "console.log('--- common ---')"
	-$(DOCKER_COMPOSE) -f $(COMMON_COMPOSE) ps
	@$(NODE) -e "console.log('--- notifications ---')"
	-$(DOCKER_COMPOSE) -f $(NOTIFICATIONS_COMPOSE) ps

docker-cache-up:
	$(DOCKER_COMPOSE) -f $(CACHE_COMPOSE) up -d --wait --wait-timeout 60

docker-cache-down:
	$(DOCKER_COMPOSE) -f $(CACHE_COMPOSE) down --remove-orphans

docker-cache-logs:
	$(DOCKER_COMPOSE) -f $(CACHE_COMPOSE) logs -f

docker-common-up:
	$(DOCKER_COMPOSE) -f $(COMMON_COMPOSE) up -d

docker-common-down:
	$(DOCKER_COMPOSE) -f $(COMMON_COMPOSE) down --remove-orphans

docker-common-logs:
	$(DOCKER_COMPOSE) -f $(COMMON_COMPOSE) logs -f

docker-notifications-up:
	$(DOCKER_COMPOSE) -f $(NOTIFICATIONS_COMPOSE) up -d --wait --wait-timeout 60

docker-notifications-down:
	$(DOCKER_COMPOSE) -f $(NOTIFICATIONS_COMPOSE) down --remove-orphans

docker-notifications-logs:
	$(DOCKER_COMPOSE) -f $(NOTIFICATIONS_COMPOSE) logs -f

# ----------------------------------------------------------------------------
# Clean
# ----------------------------------------------------------------------------

clean:
	@$(NODE) -e "const fs=require('fs'),path=require('path');for(const e of fs.readdirSync('packages')){const d=path.join('packages',e);if(!fs.statSync(d).isDirectory())continue;for(const t of ['dist','tsconfig.tsbuildinfo']){fs.rmSync(path.join(d,t),{recursive:true,force:true})}}console.log('Cleaned dist and tsconfig.tsbuildinfo in all packages.')"

clean-coverage:
	@$(NODE) -e "const fs=require('fs'),path=require('path');for(const e of fs.readdirSync('packages')){const p=path.join('packages',e,'coverage');fs.rmSync(p,{recursive:true,force:true})}console.log('Cleaned coverage directories.')"

clean-reports:
	@$(NODE) -e "const fs=require('fs');for(const f of fs.readdirSync('.')){if(/^test-report.*\.json$$/.test(f))fs.rmSync(f,{force:true})}console.log('Cleaned test report JSON files.')"

clean-pkg:
	@$(NODE) -e "const fs=require('fs'),path=require('path');const d=path.join('packages','$(PKG)');if(!fs.existsSync(d)){console.error('Package not found: '+d);process.exit(1)}for(const t of ['dist','tsconfig.tsbuildinfo','coverage']){fs.rmSync(path.join(d,t),{recursive:true,force:true})}console.log('Cleaned '+d)"

clean-all: clean clean-coverage clean-reports

clean-node-modules:
	@$(NODE) -e "const fs=require('fs'),path=require('path');fs.rmSync('node_modules',{recursive:true,force:true});for(const e of fs.readdirSync('packages')){fs.rmSync(path.join('packages',e,'node_modules'),{recursive:true,force:true})}console.log('Removed root and package node_modules.')"

# ----------------------------------------------------------------------------
# CI & Verification
# ----------------------------------------------------------------------------

ci: install-ci build-all test-unit-ci

check: typecheck test-unit-ci

verify: build-all test-unit-ci

# ----------------------------------------------------------------------------
# Publish & Audit
# ----------------------------------------------------------------------------

publish-dry-run:
	@$(NODE) -e "const {spawnSync}=require('child_process'),path=require('path');const cwd=path.join('packages','$(PKG)');const r=spawnSync('$(NPM)',['publish','--dry-run','--access','public'],{cwd,stdio:'inherit',shell:true});process.exit(r.status??1)"

publish-all-dry-run:
	@$(NODE) -e "const {spawnSync}=require('child_process'),path=require('path');const pkgs=['cache','common','validation','notifications','upload','core'];for(const p of pkgs){console.log('\n=== dry-run '+p+' ===');const r=spawnSync('$(NPM)',['publish','--dry-run','--access','public'],{cwd:path.join('packages',p),stdio:'inherit',shell:true});if(r.status!==0)process.exit(r.status??1)}"

publish-pkg:
	@$(NODE) -e "const {execSync,spawnSync}=require('child_process'),fs=require('fs'),path=require('path');const dir=path.join('packages','$(PKG)');const j=JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8').trim());let exists=false;try{execSync('$(NPM) view '+j.name+'@'+j.version+' version',{stdio:'ignore'});exists=true}catch{}if(exists){console.log('Skipping '+j.name+'@'+j.version+' (already published)')}else{console.log('Publishing '+j.name+'@'+j.version+'...');const r=spawnSync('$(NPM)',['publish','--access','public'],{cwd:dir,stdio:'inherit',shell:true});process.exit(r.status??1)}"

publish-all:
	@$(NODE) -e "const {execSync,spawnSync}=require('child_process'),fs=require('fs'),path=require('path');const pkgs=['cache','common','validation','notifications','upload','core'];for(const p of pkgs){const dir=path.join('packages',p);const j=JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8').trim());let exists=false;try{execSync('$(NPM) view '+j.name+'@'+j.version+' version',{stdio:'ignore'});exists=true}catch{}if(exists){console.log('Skipping '+j.name+'@'+j.version+' (already published)')}else{console.log('Publishing '+j.name+'@'+j.version+'...');const r=spawnSync('$(NPM)',['publish','--access','public'],{cwd:dir,stdio:'inherit',shell:true});if(r.status!==0)process.exit(r.status??1)}}"

publish-root:
	@$(NODE) -e "const {execSync,spawnSync}=require('child_process'),fs=require('fs');const j=JSON.parse(fs.readFileSync('package.json','utf8').trim());let exists=false;try{execSync('$(NPM) view '+j.name+'@'+j.version+' version',{stdio:'ignore'});exists=true}catch{}if(exists){console.log('Skipping '+j.name+'@'+j.version+' (already published)')}else{console.log('Publishing '+j.name+'@'+j.version+'...');const r=spawnSync('$(NPM)',['publish','--access','public'],{stdio:'inherit',shell:true});process.exit(r.status??1)}"

outdated:
	$(PNPM) -r outdated

audit:
	$(PNPM) audit

# ----------------------------------------------------------------------------
# Git Helpers
# ----------------------------------------------------------------------------

git-status:
	$(GIT) status -s

git-log:
	$(GIT) log -n 15 --oneline --decorate

git-diff:
	$(GIT) diff --stat
