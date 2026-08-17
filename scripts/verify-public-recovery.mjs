#!/usr/bin/env node

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const packageJson = JSON.parse(read("package.json"));
const workflow = read(".github/workflows/recovery-ci.yml");

assert.equal(packageJson.packageManager, "npm@9.9.4");
assert.deepEqual(packageJson.engines, { node: ">=18 <19" });
assert.equal(read(".nvmrc").trim(), "18.20.8");
assert.equal(JSON.parse(read("package-lock.json")).lockfileVersion, 2);
assert.equal(
  existsSync(new URL("../.github/workflows/deploy.yml", import.meta.url)),
  false,
  "The recovery branch must not retain automatic production deployment"
);

assert.match(workflow, /^permissions:\n  contents: read$/m);
assert.match(workflow, /CYPRESS_INSTALL_BINARY: "0"/);
assert.match(workflow, /npm install --global npm@9\.9\.4/);
assert.match(workflow, /npm ci/);
assert.match(workflow, /npx prisma generate/);
assert.match(workflow, /npm run lint/);
assert.match(workflow, /npm run typecheck/);
assert.match(workflow, /npm test -- --run/);
assert.match(workflow, /npm run build/);
assert.doesNotMatch(
  workflow,
  /\$\{\{\s*secrets\.|FLY_API_TOKEN|docker\/login-action|docker\/build-push-action|prisma migrate|prisma db seed/
);

const actionUses = [...workflow.matchAll(/^\s*uses:\s*(\S+)/gm)].map(
  (match) => match[1]
);
assert.ok(actionUses.length > 0, "Recovery CI must use pinned actions");
for (const action of actionUses) {
  assert.match(
    action,
    /^[^@\s]+@[0-9a-f]{40}$/,
    `Action is not pinned to a full commit SHA: ${action}`
  );
}

console.log("Public recovery contract verified");
