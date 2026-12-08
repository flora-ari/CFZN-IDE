#!/usr/bin/env bash
set -euo pipefail
umask 077
WORK=/tmp/cfzn-book-case-blocks-20261205
NODE=/home/wwwroot/cfzn-ide/runtime/node-24.14.0
SOURCE=ecf7d0ff7410647fad1c2324e714996a7a867377e2d21bda95f97cee056d9587
EXPECTED=f255ffb69982b1d541a1ddcdef9fbf8c5d83c269a8faed770e1ce311ea09ade0
MAPPING=50855624be81631babab5b361856dfa622b390c2070368b9c5d6cc4182cf222c
exec 9>/run/lock/cfzn-ide-deploy.lock
flock -n 9 || { echo 'Another IDE deployment is running.' >&2; exit 1; }
"$NODE" --env-file=/etc/cfzn-ide-integration.env "$WORK/publish-book-case-blocks.mjs" \
  /home/wwwroot/cfzn-ide/current/api "$WORK/mapping.json" "$MAPPING" "$SOURCE" --dry-run > "$WORK/dry-run.json"
"$NODE" -e 'const fs=require("node:fs"),r=JSON.parse(fs.readFileSync(process.argv[1]));if(r.version!==process.argv[2])throw Error("Reviewed catalog differs")' "$WORK/dry-run.json" "$EXPECTED"
"$NODE" --env-file=/etc/cfzn-ide-integration.env "$WORK/publish-book-case-blocks.mjs" \
  /home/wwwroot/cfzn-ide/current/api "$WORK/mapping.json" "$MAPPING" "$SOURCE" --publish > "$WORK/publish.json"
systemctl restart cfzn-ide.service
for attempt in {1..15}; do
  if curl --fail --silent --show-error https://ide.xiaodaiyang.top/api/v1/cases > "$WORK/public-after.json"; then
    if "$NODE" -e 'const fs=require("node:fs"),r=JSON.parse(fs.readFileSync(process.argv[1]));if(r.version!==process.argv[2]||r.items.length!==223)process.exit(1)' "$WORK/public-after.json" "$EXPECTED"; then
      cat "$WORK/publish.json"
      systemctl is-active cfzn-ide.service
      exit 0
    fi
  fi
  sleep 1
done
echo 'New catalog did not become ready; restoring prior catalog configuration.' >&2
cp -p "/home/wwwroot/cfzn-ide/backups/book-case-blocks-20261205/$EXPECTED/integration.env.before" /etc/cfzn-ide-integration.env
systemctl restart cfzn-ide.service
exit 1
