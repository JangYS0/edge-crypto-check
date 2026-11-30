# edge-crypto-check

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