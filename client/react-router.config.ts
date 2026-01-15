import type { Config } from "@react-router/dev/config";

// Support subpath deployments via VITE_BASE_PATH env var (e.g., "/koito/")
// Remove trailing slash for basename (React Router expects "/koito" not "/koito/")
const basePath = (process.env.VITE_BASE_PATH || '/').replace(/\/$/, '') || undefined;

export default {
  // Config options...
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: false,
  // Set basename for subpath deployments
  basename: basePath === '/' ? undefined : basePath,
} satisfies Config;
