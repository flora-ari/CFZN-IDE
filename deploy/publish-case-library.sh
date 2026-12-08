#!/usr/bin/env bash
set -euo pipefail
umask 077

WORK=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
EXPECTED_SHA=${1:?archive SHA256 required}
EXPECTED_VERSION=${2:?catalog version required}
[[ $EXPECTED_SHA =~ ^[a-f0-9]{64}$ && $EXPECTED_VERSION =~ ^[a-f0-9]{64}$ ]] || exit 2

cd "$WORK"
printf '%s  case-import.tar.gz\n' "$EXPECTED_SHA" | sha256sum --check -
mkdir -p tool
tar -xzf case-import.tar.gz -C tool
cd tool
printf 'Installing isolated case importer dependencies.\n'
npm ci --include=dev --no-audit --no-fund
printf 'Validating case library.\n'
node scripts/import-case-library.mjs input/manifest.json --dry-run > "$WORK/dry-run.json"
printf 'Publishing verified objects to MinIO.\n'
node --env-file=/etc/cfzn-ide-integration.env scripts/import-case-library.mjs input/manifest.json --publish > "$WORK/publish.json"
node - "$WORK" "$EXPECTED_VERSION" <<'NODE'
const fs = require('node:fs');
const path = require('node:path');
const [work, expected] = process.argv.slice(2);
const report = JSON.parse(fs.readFileSync(path.join(work, 'publish.json'), 'utf8'));
const dry = JSON.parse(fs.readFileSync(path.join(work, 'dry-run.json'), 'utf8'));
if (report.mode !== 'publish' || report.version !== expected || dry.version !== expected ||
    report.caseCount !== dry.caseCount || report.variantCount !== dry.variantCount || report.caseCount < 1) {
  throw new Error('The published case library does not match the validated snapshot.');
}
const file = '/etc/cfzn-ide-integration.env';
const original = fs.readFileSync(file, 'utf8');
const backup = path.join('/home/wwwroot/cfzn-ide/backups', path.basename(work));
fs.mkdirSync(backup, { recursive: true, mode: 0o700 });
fs.chmodSync(backup, 0o700);
const backupFile = path.join(backup, 'integration.env.before');
if (!fs.existsSync(backupFile)) fs.writeFileSync(backupFile, original, { mode: 0o600, flag: 'wx' });
const updates = { IDE_CASE_LIBRARY_VERSION: expected, IDE_PROJECT_MAX_BYTES: '134217728' };
const lines = original.split(/\r?\n/).filter(line => !Object.hasOwn(updates, line.split('=')[0].trim()));
const content = lines.join('\n').replace(/\n*$/, '\n') + Object.entries(updates).map(([key, value]) => key + '=' + value).join('\n') + '\n';
const temporary = file + '.cases-' + process.pid;
fs.writeFileSync(temporary, content, { mode: 0o600 });
fs.renameSync(temporary, file);
console.log(JSON.stringify({ configuredVersion: expected, projectMaxBytes: 134217728, ...report }, null, 2));
NODE
