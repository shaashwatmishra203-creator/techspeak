#!/bin/zsh
S=WORK_FOLDER; cd $S/w
$S/cc -p --model sonnet --setting-sources project --strict-mcp-config --mcp-config '{"mcpServers":{}}' --tools "" < $S/big/gen/$1.txt > $S/big/gen/$1.out 2> $S/big/gen/$1.err
