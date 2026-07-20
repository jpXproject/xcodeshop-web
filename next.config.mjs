/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  // Allow cross-origin requests from network hosts in development
  allowedDevOrigins: ['192.168.1.201', 'localhost', '127.0.0.1'],
  
  // Image optimization from Supabase Storage
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
        pathname: '/storage/v1/**',
      },
    ],
    unoptimized: false,
  },
};

export default nextConfig;
