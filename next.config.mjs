const dev = process.env.NODE_ENV === "development";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Dev server doesn't serve public/<dir>/index.html at /<dir>/; export does.
  ...(dev && {
    skipTrailingSlashRedirect: true,
    rewrites: async () => [
      { source: "/resume", destination: "/resume/index.html" },
      { source: "/resume/", destination: "/resume/index.html" },
    ],
  }),
};

export default nextConfig;
