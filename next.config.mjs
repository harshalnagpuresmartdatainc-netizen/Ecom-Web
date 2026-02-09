/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "model-avatar.s3.eu-north-1.amazonaws.com",
      },
    ],
  },
  // Suppress specific hydration warnings from browser extensions
  reactStrictMode: true,
};

export default nextConfig;
