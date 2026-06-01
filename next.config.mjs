/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/index.php",
        destination: "/",
        permanent: true
      },
      {
        source: "/about.php",
        destination: "/about",
        permanent: true
      },
      {
        source: "/contact.php",
        destination: "/contact",
        permanent: true
      },
      {
        source: "/web-development.php",
        destination: "/web-development",
        permanent: true
      },
      {
        source: "/mobile-app-development.php",
        destination: "/mobile-app-development",
        permanent: true
      }
    ];
  }
};

export default nextConfig;
