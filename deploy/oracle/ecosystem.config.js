module.exports = {
  apps: [
    {
      name: "smartmag-main-blog",
      cwd: "/var/www/thesmartmag/blog",
      script: "npm",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 3001,
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "2G",
    },
    {
      name: "smartmag-store",
      cwd: "/var/www/thesmartmag/store",
      script: "npm",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 3002,
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "2G",
    },
    {
      name: "smartmag-travel",
      cwd: "/var/www/thesmartmag/travel",
      script: "npm",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 3003,
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "2G",
    },
  ],
};
