#!/bin/bash
# Kill any React dev server already running
pkill -f "react-scripts"

# Start React frontend
cd frontend
npm run start &
FRONTEND_PID=$!
cd ..

# Start Electron overlay
cd electron
npm run electron &
ELECTRON_PID=$!
cd ..

# Start backend
cd backend
npm run start &
BACKEND_PID=$!
cd ..

trap "kill $FRONTEND_PID $ELECTRON_PID $BACKEND_PID" SIGINT
wait
