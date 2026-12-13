# Contributing to BTS Software (`bts-soft`)

Thank you for your interest in contributing to `bts-soft`. This guide outlines the workflow, coding standards, and testing requirements for contributing to the monorepo.

---

## Prerequisites

- **Node.js:** `>= 20.17.0`
- **pnpm:** `10.18.1` (managed via `packageManager` in root `package.json`)
- **Docker:** Optional, required only for running Redis/DB-backed end-to-end (E2E) tests.

---

## Getting Started

1. **Fork and Clone the Repository**

   ```bash
   git clone https://github.com/Omar-Sa6ry/bts-soft.git
   cd bts-soft
   ```

2. **Install Dependencies**

   ```bash
   pnpm install
   ```

3. **Build All Packages**

   ```bash
   pnpm run build:all
   ```

---

## Monorepo Structure

```text
packages/
├── core/            # @bts-soft/core (meta-package)
├── common/          # @bts-soft/common
├── cache/           # @bts-soft/cache
├── validation/      # @bts-soft/validation
├── notifications/   # @bts-soft/notifications
└── upload/          # @bts-soft/upload
```

---

## Development Workflow

1. **Create a Feature or Fix Branch:**
   Use descriptive branch names:
   - `feat/<short-description>` for new features
   - `fix/<short-description>` for bug fixes
   - `docs/<short-description>` for documentation updates
   - `refactor/<short-description>` for code refactoring

2. **Make Your Changes:**
   - Follow the existing TypeScript style and NestJS patterns in each package.
   - Keep functions focused, avoid duplicating logic, and preserve existing public APIs unless a breaking change is intended.
   - Update or add unit tests (`*.spec.ts`) for any new behavior or bug fix.

3. **Run Tests:**

   ```bash
   # Run unit tests for a specific package
   pnpm --filter @bts-soft/validation test
   pnpm --filter @bts-soft/cache test
   pnpm --filter @bts-soft/notifications test
   pnpm --filter @bts-soft/upload test
   ```

4. **Verify Build:**

   ```bash
   pnpm run build:all
   ```

---

## Commit Guidelines

Write clear, concise commit messages following Conventional Commits:

- `feat(notifications): add retry jitter to BullMQ processor`
- `fix(validation): handle empty string in EmailField decorator`
- `docs(core): update README with system design diagrams`
- `chore(deps): bump typescript to 5.9.3`

---

## Pull Request Process

1. Ensure `pnpm run build:all` and all relevant unit tests pass.
2. Update documentation (`README.md` or package-level `README.md`) if your change affects public APIs, configuration, or environment variables.
3. Open a Pull Request against `main` with a clear description of the problem, solution, and test coverage.
4. Respond to review feedback promptly.

---

## Questions

If you have questions about architecture or design decisions, feel free to open a GitHub issue at [https://github.com/Omar-Sa6ry/bts-soft/issues](https://github.com/Omar-Sa6ry/bts-soft/issues).
