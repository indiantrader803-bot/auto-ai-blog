#!/usr/bin/env bash
# ==============================================================================
# TheSmartMag Strategy 2: Complete Subdomain Separation Setup Script
# Runs on Ubuntu 22.04 / 24.04 LTS (Oracle Cloud Ampere A1 or x86_64)
# ==============================================================================

set -e

echo "=========================================================="
echo "🚀 Starting TheSmartMag Strategy 2 Multi-Site Setup"
echo "=========================================================="

# 1. Update system packages
echo "📦 Updating Ubuntu system repositories..."
sudo apt-get update && sudo apt-get upgrade -y

# 2. Install essential prerequisites (curl, git, ufw, nginx, certbot)
echo "📦 Installing prerequisites..."
sudo apt-get install -y curl git ufw nginx certbot python3-certbot-nginx build-essential

# 3. Install Node.js 20.x LTS & npm
if ! command -v node &> /dev/null; then
    echo "📦 Installing Node.js 20 LTS..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi
echo "✅ Node version: $(node -v)"
echo "✅ NPM version: $(npm -v)"

# 4. Install PM2 process manager globally
echo "📦 Installing PM2 globally..."
sudo npm install -g pm2

# 5. Configure firewall (UFW and iptables for Oracle Cloud)
echo "🛡️ Configuring Firewall rules (HTTP, HTTPS, SSH)..."
sudo ufw allow 22/tcp || true
sudo ufw allow 80/tcp || true
sudo ufw allow 443/tcp || true
sudo ufw --force enable || true

# Oracle Cloud iptables rules to ensure external traffic reaches Nginx
sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 80 -j ACCEPT || true
sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 443 -j ACCEPT || true
sudo netfilter-persistent save || true

# 6. Create 4 Distinct Directories under /var/www/thesmartmag
echo "📁 Setting up 4 distinct directories for Strategy 2..."
sudo mkdir -p /var/www/thesmartmag/corporate  # thesmartmag.com (Port 3000)
sudo mkdir -p /var/www/thesmartmag/blog       # blog.thesmartmag.com (Port 3001)
sudo mkdir -p /var/www/thesmartmag/store      # store.thesmartmag.com (Port 3002)
sudo mkdir -p /var/www/thesmartmag/travel     # travel.thesmartmag.com (Port 3003)
sudo chown -R $USER:$USER /var/www/thesmartmag

# 7. Setup Nginx Configuration
echo "⚙️ Configuring Nginx reverse proxy..."
if [ -f "./deploy/oracle/nginx-thesmartmag.conf" ]; then
    sudo cp ./deploy/oracle/nginx-thesmartmag.conf /etc/nginx/sites-available/thesmartmag
elif [ -f "./nginx-thesmartmag.conf" ]; then
    sudo cp ./nginx-thesmartmag.conf /etc/nginx/sites-available/thesmartmag
fi

sudo rm -f /etc/nginx/sites-enabled/default || true
sudo ln -sf /etc/nginx/sites-available/thesmartmag /etc/nginx/sites-enabled/thesmartmag
sudo nginx -t
sudo systemctl reload nginx
sudo systemctl enable nginx

echo "=========================================================="
echo "🎉 Strategy 2 Setup Complete!"
echo "Directories configured:"
echo "  1. /var/www/thesmartmag/corporate -> thesmartmag.com (Port 3000)"
echo "  2. /var/www/thesmartmag/blog      -> blog.thesmartmag.com (Port 3001)"
echo "  3. /var/www/thesmartmag/store     -> store.thesmartmag.com (Port 3002)"
echo "  4. /var/www/thesmartmag/travel    -> travel.thesmartmag.com (Port 3003)"
echo ""
echo "Next steps:"
echo "1. Run: pm2 start deploy/oracle/ecosystem.config.js"
echo "2. Run: sudo certbot --nginx -d thesmartmag.com -d www.thesmartmag.com -d blog.thesmartmag.com -d store.thesmartmag.com -d travel.thesmartmag.com"
echo "=========================================================="
