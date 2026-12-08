const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // API paths keep their trailing slash so the server-side proxy in
  // app/api/v1/[...path]/route.js can forward them verbatim.
  skipTrailingSlashRedirect: true,
  webpack: (config) => {
    config.resolve.alias["@"] = path.resolve(__dirname);
    return config;
  },
};

module.exports = nextConfig;
