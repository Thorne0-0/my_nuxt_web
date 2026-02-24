
import { migrate } from 'drizzle-orm/mysql2/migrator'
import { db } from '~~/server/database'

export default defineNitroPlugin(async () => {
  if (process.dev) {
    await migrate(db, { migrationsFolder: './drizzle' })
    console.log('✅ Drizzle migrations applied')
  }
})