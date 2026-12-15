import type { NextConfig } from 'next';
const config: NextConfig = { distDir: process.env.SKILLSWAP_BUILD_DIR || '.next', devIndicators: false };
export default config;
