/** @type {import('next').NextConfig} */

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
process.env.NEXT_TELEMETRY_DISABLED = '1';
process.env.NEXT_IGNORE_INCORRECT_LOCKFILE = '1';

const nextConfig = {
};

module.exports = nextConfig;