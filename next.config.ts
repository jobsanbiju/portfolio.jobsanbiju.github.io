import type { NextConfig } from "next";
const config: NextConfig = { poweredByHeader:false, async redirects() {
 return ["/production/trades","/trades"].map(source => ({source, destination:"https://trades.jobsanbiju.com/", permanent:false}));
} };
export default config;
