import test from "node:test";
import assert from "node:assert/strict";
import { scanSource } from "./bin/cli.mjs";

test("flags Node-only crypto, Buffer, fs, and randomBytes APIs", () => {
  const badCode = `
import crypto from 'node:crypto';
import fs from 'fs/promises';
const buf = Buffer.from('secret');
const token = crypto.randomBytes(16);
`;
  const findings = scanSource(badCode, "middleware.ts");
  const rules = new Set(findings.map((f) => f.rule));
  assert.ok(rules.has("node-crypto-import"));
  assert.ok(rules.has("node-fs-import"));
  assert.ok(rules.has("buffer-global"));
  assert.ok(rules.has("crypto-randombytes"));
  assert.equal(findings.length, 4);
});

test("passes clean Web Crypto API code with zero findings", () => {
  const cleanCode = `
const bytes = crypto.getRandomValues(new Uint8Array(16));
const encoded = new TextEncoder().encode('hello');
const digest = await globalThis.crypto.subtle.digest('SHA-256', encoded);
`;
  const findings = scanSource(cleanCode, "edge.ts");
  assert.equal(findings.length, 0);
});
