#!/bin/bash
cd "$(dirname "$0")"
echo "Building..."
npx vite build
echo "Starting server on http://localhost:5173/"
echo "Press Ctrl+C to stop"
npx vite preview --host 0.0.0.0 --port 5173