#!/usr/bin/env node
// Hard-fails `pnpm install` (or any other script) when the running Node.js
// is older than the project's required major version. `engines` + pnpm's
// `engine-strict` only warn for the root package, so we enforce it here.
//
// Bump REQUIRED_MAJOR + the engines field + .nvmrc together.

const REQUIRED_MAJOR = 24;

const [majorStr] = process.versions.node.split('.');
const major = Number(majorStr);

if (Number.isNaN(major) || major < REQUIRED_MAJOR) {
  const red = (s) => `\u001b[31m${s}\u001b[0m`;
  const bold = (s) => `\u001b[1m${s}\u001b[0m`;
  console.error(
    `\n${red(bold('✗ Wrong Node.js version'))}\n` +
      `  This project requires Node.js >= ${REQUIRED_MAJOR}.x.\n` +
      `  Detected:      v${process.versions.node}\n` +
      `  Recommended:   run \`nvm use\` (an .nvmrc is checked in) ` +
      `or install Node ${REQUIRED_MAJOR} from https://nodejs.org/\n`,
  );
  process.exit(1);
}
