const isPages = process.env.GITHUB_PAGES === 'true'
const basePath = isPages ? '/essam-el-zeiny' : ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  ...(isPages
    ? {
        output: 'export',
        trailingSlash: true,
        basePath,
        images: { unoptimized: true },
        env: { NEXT_PUBLIC_BASE_PATH: basePath },
      }
    : {
        async headers() {
          return [
            {
              source: '/:path*',
              headers: [
                { key: 'X-Content-Type-Options', value: 'nosniff' },
                { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
                { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
              ],
            },
          ]
        },
      }),
}

export default nextConfig
