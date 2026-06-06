#!/bin/bash
echo "Starting TravelGo - Tour & Travels App"
echo ""

# Start backend
echo "[1/2] Starting backend server..."
cd ~/tour-travels-app/server
node index.js &
SERVER_PID=$!
sleep 2

# Start frontend dev server
echo "[2/2] Starting frontend dev server..."
cd ~/tour-travels-app/client
npx vite --host &
CLIENT_PID=$!

echo ""
echo "========================================"
echo "  TravelGo App is running!"
echo "  Frontend: http://localhost:5173"
echo "  Backend:  http://localhost:3000"
echo "========================================"
echo ""
echo "Clerk Auth is configured (add keys to client/.env and server/.env)"
echo "  Get keys at: https://clerk.com"
echo ""
echo "Legacy Test Accounts (for local DB):"
echo "  Admin: admin@travelgo.com / password123"
echo "  User:  alice@example.com / password123"
echo "  User:  bob@example.com   / password123"
echo "  User:  grace@example.com / password123"
echo ""
echo "Press Ctrl+C to stop all services"

trap "kill $SERVER_PID $CLIENT_PID 2>/dev/null; exit" SIGINT SIGTERM
wait
