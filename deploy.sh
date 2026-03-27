#!/bin/bash

set -e
echo "🚀 Deploying Interview Copilot..."

# Step 1: Build React frontend
echo "▶️ Building React frontend..."
cd frontend
npm run build
cd ..

# Step 2: Copy build to Nginx web root
echo "▶️ Updating Nginx web root..."
sudo rm -rf /var/www/html/*
sudo cp -r frontend/build/* /var/www/html/

# Step 3: Restart Nginx
echo "▶️ Restarting Nginx..."
sudo systemctl restart nginx

# Step 4: Start backend + Electron overlay with PM2
echo "▶️ Starting backend + Electron overlay..."
cd backend
pm2 start npm --name "copilot-backend" -- run start
cd ../electron
pm2 start npm --name "copilot-overlay" -- run electron
cd ..

# Step 5: Save PM2 state for auto‑restart
pm2 save

echo "✅ Deployment complete. Copilot is live!"
