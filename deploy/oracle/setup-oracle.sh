#!/usr/bin/env bash
# ==============================================================================
# TheSmartMag Multi-Service Ecosystem - Automated Oracle Setup Script
# Architecture:
# - thesmartmag.com & www.thesmartmag.com -> Port 3000 (3D Corporate Portal)
# - blog.thesmartmag.com                  -> Port 3001 (Blog & Tech Magazine)
# - store.thesmartmag.com                 -> Port 3002 (E-Commerce & Dropshipping)
# - travel.thesmartmag.com                -> Port 3003 (Travel & Flights)
# - trade.thesmartmag.com                 -> Port 3004 (Quantitative Trading Desk)
# - business.thesmartmag.com              -> Port 3005 (Enterprise B2B Agency)
# ==============================================================================

set -e

echo ">>> [1/7] Updating system packages & installing core dependencies..."
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl wget git build-essential nginx ufw certbot python3-certbot-nginx

echo ">>> [2/7] Installing Node.js 20.x & PM2..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2

echo ">>> [3/7] Configuring UFW Firewall for Ports 80 & 443..."
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw --force enable

echo ">>> [4/7] Creating service folder structure under /var/www/thesmartmag/..."
sudo mkdir -p /var/www/thesmartmag/{corporate,blog,store,travel,trade,business}
sudo chown -R $USER:$USER /var/www/thesmartmag

echo ">>> [5/7] Deploying Nginx Multi-Service Reverse Proxy Configuration..."
sudo cp deploy/oracle/nginx-thesmartmag.conf /etc/nginx/sites-available/thesmartmag.conf
sudo ln -sf /etc/nginx/sites-available/thesmartmag.conf /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl restart nginx

echo ">>> [6/7] Next steps to launch the ecosystem:"
echo "----------------------------------------------------------------------"
echo "1. Clone or copy your repository code into the 6 target directories:"
echo "   - /var/www/thesmartmag/corporate"
echo "   - /var/www/thesmartmag/blog"
echo "   - /var/www/thesmartmag/store"
echo "   - /var/www/thesmartmag/travel"
echo "   - /var/www/thesmartmag/trade"
echo "   - /var/www/thesmartmag/business"
echo ""
echo "2. Install & build each service:"
echo "   cd /var/www/thesmartmag/corporate && npm install && npm run build"
echo "   (Repeat for blog, store, travel, trade, business)"
echo ""
echo "3. Start all 6 services with PM2:"
echo "   pm2 start deploy/oracle/ecosystem.config.js"
echo "   pm2 save"
echo "   pm2 startup"
echo ""
echo "4. Obtain free SSL certificates via Certbot for all domains:"
echo "   sudo certbot --nginx -d thesmartmag.com -d www.thesmartmag.com -d blog.thesmartmag.com -d store.thesmartmag.com -d travel.thesmartmag.com -d trade.thesmartmag.com -d business.thesmartmag.com"
echo "----------------------------------------------------------------------"
echo ">>> Setup completed successfully!"
