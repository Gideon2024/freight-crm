const fs = require('fs');
const path = require('path');

// Copy PostgreSQL schema to main schema file
const postgresqlSchema = path.join(__dirname, '..', 'prisma', 'schema.postgresql.prisma');
const mainSchema = path.join(__dirname, '..', 'prisma', 'schema.prisma');

console.log('🔄 Preparing for Render deployment...');

// Backup current schema
const currentSchema = fs.readFileSync(mainSchema, 'utf8');
fs.writeFileSync(path.join(__dirname, '..', 'prisma', 'schema.sqlite.backup'), currentSchema);
console.log('✅ Backed up SQLite schema');

// Copy PostgreSQL schema
const postgresqlContent = fs.readFileSync(postgresqlSchema, 'utf8');
fs.writeFileSync(mainSchema, postgresqlContent);
console.log('✅ Updated schema.prisma to use PostgreSQL');

console.log('\n📝 Next steps:');
console.log('1. Commit and push to GitHub');
console.log('2. Deploy on Render following RENDER_DEPLOYMENT.md');
console.log('3. Set DATABASE_URL environment variable in Render');

