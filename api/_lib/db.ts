import { neon } from '@neondatabase/serverless';

export function getConnectionString(): string | null {
  const url =
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.DATABASE_URL_UNPOOLED?.trim() ||
    '';
  return url.length > 0 ? url : null;
}

export function isDatabaseConfigured(): boolean {
  return getConnectionString() !== null;
}

export function getSqlClient() {
  const url = getConnectionString();
  if (!url) {
    throw new Error('DATABASE_URL environment variable is not configured.');
  }
  return neon(url);
}
