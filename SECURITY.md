# Security Policy

## Supported Versions

The following versions of the `@bts-soft` packages are currently supported with security updates:

| Package | Supported Version |
| :--- | :--- |
| `@bts-soft/core` | `3.5.x` |
| `@bts-soft/common` | `1.6.x` |
| `@bts-soft/cache` | `1.2.x` |
| `@bts-soft/validation` | `1.3.x` |
| `@bts-soft/notifications` | `2.2.x` |
| `@bts-soft/upload` | `1.7.x` |

---

## Reporting a Vulnerability

We take the security of `bts-soft` seriously. If you discover a security vulnerability, please **do not** open a public GitHub issue.

Instead, report it privately using one of the following channels:

1. **GitHub Security Advisories:** Submit a private vulnerability report directly via the repository's Security tab:  
   [https://github.com/Omar-Sa6ry/bts-soft/security/advisories/new](https://github.com/Omar-Sa6ry/bts-soft/security/advisories/new)
2. **Direct Contact:** Reach out to the maintainer via:
   - **Email:** [omarsabry.dev@gmail.com](mailto:omarsabry.dev@gmail.com)
   - **WhatsApp:** [https://wa.me/201091854368](https://wa.me/201091854368)
   - **Phone:** `+201091854368`
   - **Portfolio:** [https://omarsabry.vercel.app/](https://omarsabry.vercel.app/)
   - **GitHub:** [https://github.com/Omar-Sa6ry](https://github.com/Omar-Sa6ry)
   - **NPM:** [https://www.npmjs.com/~omarsabry](https://www.npmjs.com/~omarsabry)
   - **LinkedIn:** [https://www.linkedin.com/in/engomarsabry](https://www.linkedin.com/in/engomarsabry)

### What to Include in Your Report

To help us triage and resolve the issue quickly, please include:

- The affected package name(s) and version(s)
- A clear description of the vulnerability and its potential impact
- Step-by-step reproduction instructions or a minimal proof-of-concept (PoC)
- Any suggested remediation or patch, if available

---

## Response Timeline

- **Acknowledgment:** Within 48 hours of receiving your report.
- **Initial Assessment:** Within 5 business days, including severity classification.
- **Remediation & Disclosure:** We aim to release a patched version as soon as possible and will coordinate public disclosure with you once the fix is published.

---

## Built-in Security Safeguards

`bts-soft` includes several defense-in-depth mechanisms:

- **SQL Injection Screening (`@bts-soft/common`):** `SqlInjectionInterceptor` inspects incoming REST and GraphQL payloads, with explicit opt-out via `@SkipSqlCheck()`.
- **Strict DTO Validation (`@bts-soft/validation`):** `ValidationPipe` enforces whitelisting and strips unknown properties.
- **SSRF Protection (`@bts-soft/notifications`):** `SsrfValidator` and `SafeAgentFactory` block private, loopback, link-local, ULA, CGNAT, and unspecified IP ranges on outbound `WebhookChannel`, `DiscordChannel`, `TeamsChannel`, and `SlackChannel` (webhook mode) dispatches.
- **Rate Limiting (`@bts-soft/validation`, `@bts-soft/notifications`, `@bts-soft/upload`):** Redis-backed rate limiters protect endpoints, notification channels, and upload routes.
