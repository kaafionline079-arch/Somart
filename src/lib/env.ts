// Environment validation utility

export function validateEnvironment() {
  const required = {
    VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
    VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY,
  };

  const missing = Object.entries(required)
    .filter(([_, value]) => !value)
    .map(([key]) => key);

  if (missing.length > 0) {
    console.error('Missing environment variables:', missing.join(', '));
    console.error('Please set these in your .env.local file');
    console.error('See .env.local.example for reference');
    return false;
  }

  return true;
}

export function getEnvironment() {
  return {
    supabaseUrl: import.meta.env.VITE_SUPABASE_URL,
    supabaseKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    isDev: import.meta.env.DEV,
    isProd: import.meta.env.PROD,
  };
}
