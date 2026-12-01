# edge-crypto-check

[![CI](https://github.com/JangYS0/edge-crypto-check/actions/workflows/ci.yml/badge.svg)](https://github.com/JangYS0/edge-crypto-check/actions/workflows/ci.yml) ![Node >=18](https://img.shields.io/badge/node-%3E%3D18-339933?style=flat-square) ![Zero Dependencies](https://img.shields.io/badge/dependencies-0-0f172a?style=flat-square) ![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

Zero-dependency Node.js CLI & ESM helper that scans **Next.js Edge Middleware (`middleware.ts`)**, **Edge Route Handlers**, and **Cloudflare Workers** for Node-only APIs (`node:crypto`, `crypto.randomBytes`, `Buffer.from`, `node:fs`) before production deployment crashes.

## Quick Usage

```bash
node bin/cli.mjs ./src/middleware.ts
```

## Companion Guide & Free Browser Security Tools

- **Migration Deep-Dive**: [Next.js Edge Middleware: Migrating from node:crypto to Web Crypto API](https://global-utils.com/en/blog/nextjs-middleware-edge-runtime-unsupported-node-crypto)
- **JWT Debugger (`alg:none` & `exp` check)**: [NerdKit JWT Decoder](https://global-utils.com/en/jwt-decoder)
- **Web Crypto Hash & HMAC Tool**: [NerdKit Hash Generator](https://global-utils.com/en/hash-generator)
- **JWK / Public Key Inspector**: [NerdKit JWK Inspector](https://global-utils.com/en/jwk-inspector)
- **Local MCP Diagnostics**: [JangYS0/nerdkit-mcp](https://github.com/JangYS0/nerdkit-mcp)
