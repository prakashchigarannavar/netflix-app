/**
 * Database connection utility
 * Uses PostgreSQL connection string from environment variables
 */

// Database connection will be initialized when needed
let dbConnection: any = null

/**
 * Get database connection string from environment
 */
export function getDatabaseUrl(): string {
  const dbUrl = process.env.DATABASE_URL
  
  if (!dbUrl) {
    throw new Error('DATABASE_URL environment variable is not set')
  }
  
  return dbUrl
}

/**
 * Parse database connection string
 */
export function parseDatabaseUrl(url: string) {
  try {
    const parsedUrl = new URL(url)
    return {
      host: parsedUrl.hostname,
      port: parseInt(parsedUrl.port) || 5432,
      database: parsedUrl.pathname.slice(1) || 'defaultdb',
      user: parsedUrl.username,
      password: parsedUrl.password,
      ssl: parsedUrl.searchParams.get('sslmode') === 'require',
    }
  } catch (error) {
    throw new Error('Invalid DATABASE_URL format')
  }
}

/**
 * Example: Get database connection config
 * This can be used with pg library or other PostgreSQL clients
 */
export function getDbConfig() {
  const dbUrl = getDatabaseUrl()
  return parseDatabaseUrl(dbUrl)
}
