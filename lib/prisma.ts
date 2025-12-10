import { PrismaClient } from '@prisma/client'
import path from 'path'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Resolve database path relative to project root for Next.js
const getDatabaseUrl = () => {
  const dbUrl = process.env.DATABASE_URL
  if (!dbUrl) {
    throw new Error('DATABASE_URL is not set')
  }
  
  // If it's a relative path, resolve it from project root
  if (dbUrl.startsWith('file:./')) {
    const projectRoot = process.cwd()
    const dbPath = dbUrl.replace('file:./', '')
    const absolutePath = path.resolve(projectRoot, dbPath)
    // Use forward slashes for SQLite on Windows
    return `file:${absolutePath.replace(/\\/g, '/')}`
  }
  
  return dbUrl
}

// Override DATABASE_URL for Prisma client
if (process.env.DATABASE_URL?.startsWith('file:./')) {
  process.env.DATABASE_URL = getDatabaseUrl()
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

