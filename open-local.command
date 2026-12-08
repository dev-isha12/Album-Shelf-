#!/bin/bash

cd "$(dirname "$0")" || exit 1

if ! command -v npm >/dev/null 2>&1; then
  echo "npm is required. Install Node.js first, then run this again."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "Installing project dependencies..."
  npm install || exit 1
fi

echo "Opening The Weeknd album shelf at http://localhost:3000"
npm run dev &
SERVER_PID=$!

sleep 3
open "http://localhost:3000"

wait "$SERVER_PID"
