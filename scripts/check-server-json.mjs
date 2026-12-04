// Checks server.json before it reaches the MCP Registry.
// Usage: node scripts/check-server-json.mjs [expected-version]
import { readFileSync } from 'node:fs';

const server = JSON.parse(readFileSync('server.json', 'utf8'));
const errors = [];

if (server.name !== 'com.meridian4pm/meridian') errors.push(`name must stay com.meridian4pm/meridian, got ${server.name}`);
if (typeof server.description !== 'string' || server.description.length === 0) errors.push('description is missing');
else if (server.description.length > 100) errors.push(`description is ${server.description.length} characters; the registry allows 100`);
if (!/^\d+\.\d+\.\d+$/.test(server.version ?? '')) errors.push(`version must look like 1.2.3, got ${server.version}`);
if (server.remotes?.[0]?.url !== 'https://www.meridian4pm.com/api/mcp') errors.push('remotes[0].url must be https://www.meridian4pm.com/api/mcp');
if (JSON.stringify(server).includes(String.fromCharCode(0x2014))) errors.push('server.json contains an em dash');

const expected = process.argv[2];
if (expected && server.version !== expected) {
  errors.push(`tag says ${expected} but server.json says ${server.version}; bump server.json in the same commit you tag`);
}

if (errors.length > 0) {
  for (const e of errors) console.error(`server.json: ${e}`);
  process.exit(1);
}
console.log(`server.json OK: ${server.name} ${server.version} (${server.description.length}/100 characters)`);
