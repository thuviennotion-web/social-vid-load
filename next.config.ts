/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // BẮT BUỘC: Lệnh này bảo Next.js hãy build ra các file tĩnh
  images: {
    unoptimized: true, // BẮT BUỘC khi dùng output export
  }
};

export default nextConfig;