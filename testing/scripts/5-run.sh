#!/bin/bash
# run.sh <mod> pick|full <prompts> <out>
S=WORK_FOLDER; cd $S/w
$S/cc -p "/tseval $2 $3 $4" --plugin-dir $1 --setting-sources project --strict-mcp-config --mcp-config '{"mcpServers":{}}' </dev/null 2>&1 | tail -3
