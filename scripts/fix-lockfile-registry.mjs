#!/usr/bin/env node
// Rewrites package-lock.json "resolved" URLs that point at the internal Wix
// npm registry so they point at the public npm registry instead.
// Runs as a postinstall hook; safe to run manually: `node scripts/fix-lockfile-registry.mjs`.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const INTERNAL = /https:\/\/npm\.dev\.wixpress\.com\/api\/npm\/npm-repos\//g;
const PUBLIC = 'https://registry.npmjs.org/';

const lockPath = join(dirname(fileURLToPath(import.meta.url)), '..', 'package-lock.json');
if (!existsSync(lockPath)) process.exit(0);

const original = readFileSync(lockPath, 'utf8');
const matches = original.match(INTERNAL);
if (!matches) process.exit(0);

writeFileSync(lockPath, original.replace(INTERNAL, PUBLIC));
console.log(`fix-lockfile-registry: rewrote ${matches.length} internal registry URL(s) to ${PUBLIC}`);
