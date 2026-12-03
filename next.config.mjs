/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'drive.google.com',
      'lh3.googleusercontent.com',
      'docs.google.com',
      'i.imgur.com',
      'res.cloudinary.com',
    ],
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
