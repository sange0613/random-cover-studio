#!/bin/zsh
cd "$(dirname "$0")"
if curl -fsS http://127.0.0.1:5173/ >/dev/null 2>&1; then
  echo '网页已运行：http://127.0.0.1:5173'
else
  npm start
fi
