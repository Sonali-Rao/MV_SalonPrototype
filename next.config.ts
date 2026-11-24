import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // All images are local (public/images); serve modern formats.
    formats: ["image/avif", "image/webp"],
    // Next 16 requires every quality value used by <Image> to be allow-listed.
    qualities: [75, 80],
  },
};

export default nextConfig;
