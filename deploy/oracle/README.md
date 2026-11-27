# TheSmartMag — Oracle Cloud Free Tier Multi-Site Deployment Guide

This guide describes how to run **TheSmartMag** across 3 distinct subdomains and directories on a single **Oracle Cloud Always Free Ampere A1 (24 GB RAM / 4 OCPUs)** virtual machine.

---

## Architecture Overview

```
                      Cloudflare / Public DNS
                       │ (Ports 80 & 443 SSL)
                       ▼
             Nginx Reverse Proxy (Oracle VM)
                       │
       ┌───────────────┼───────────────┐
       ▼               ▼               ▼
   Main & Blog       Store          Travel
   (Port 3001)    (Port 3002)     (Port 3003)
```

| Site | Subdomain | Local Directory | Port | Key Features |
| :--- | :--- | :--- | :--- | :--- |
| **Main & Blog** | `thesmartmag.com` | `/var/www/thesmartmag/blog` | `3001` | 3D Motion Hero, Tech Magazine, AdSense, E-E-A-T Articles |
| **Store** | `store.thesmartmag.com` | `/var/www/thesmartmag/store` | `3002` | Curated Dropshipping, Razorpay Checkout, Amazon Tech Showcase |
| **Travel** | `travel.thesmartmag.com` | `/var/www/thesmartmag/travel` | `3003` | AI Flight/Hotel Radars, Travelpayouts Widgets, Currency Tools |

---

## Step 1: Create Oracle Cloud VM
1. Go to [Oracle Cloud Console](https://cloud.oracle.com/) → **Compute** → **Instances** → **Create Instance**.
2. **OS**: Ubuntu 22.04 or 24.04 LTS Minimal.
3. **Shape**: `VM.Standard.A1.Flex` (Ampere ARM). Allocate **2 to 4 OCPUs** and **12 to 24 GB RAM** (Always Free).
4. Save your SSH private key (`ssh-key.key`).

---

## Step 2: Open Ingress Ports in Oracle Cloud
Under **Virtual Cloud Network (VCN)** → **Security Lists**:
Add Ingress Rules for:
- Port `22` (SSH)
- Port `80` (HTTP)
- Port `443` (HTTPS)

---

## Step 3: Run the Automated Setup Script
SSH into your instance:
```bash
ssh -i /path/to/ssh-key.key ubuntu@<YOUR_ORACLE_PUBLIC_IP>
```

Clone the repository and run the setup script:
```bash
git clone https://github.com/indiantrader803-bot/auto-ai-blog.git
cd auto-ai-blog
chmod +x deploy/oracle/setup-oracle.sh
./deploy/oracle/setup-oracle.sh
```

---

## Step 4: Populate the 3 Directories
The setup script creates `/var/www/thesmartmag/blog`, `/var/www/thesmartmag/store`, and `/var/www/thesmartmag/travel`.

For the main blog:
```bash
cp -r ~/auto-ai-blog/* /var/www/thesmartmag/blog/
cp ~/auto-ai-blog/.env /var/www/thesmartmag/blog/
cd /var/www/thesmartmag/blog
npx prisma generate
npm run build
```

*(Repeat for `/store` and `/travel` with their respective codebases).*

---

## Step 5: Start All 3 Services with PM2
```bash
cd ~/auto-ai-blog
pm2 start deploy/oracle/ecosystem.config.js
pm2 save
pm2 startup
```

---

## Step 6: Setup Free HTTPS / SSL with Certbot
Point your DNS records in Cloudflare/GoDaddy/Namecheap to your Oracle Public IP:
- `A` `thesmartmag.com` → `<Oracle IP>`
- `A` `store.thesmartmag.com` → `<Oracle IP>`
- `A` `travel.thesmartmag.com` → `<Oracle IP>`

Then run:
```bash
sudo certbot --nginx -d thesmartmag.com -d www.thesmartmag.com -d store.thesmartmag.com -d travel.thesmartmag.com
```
Certbot will configure SSL certificates and auto-renewal.
