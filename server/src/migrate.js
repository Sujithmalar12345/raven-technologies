import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { pool } from './db.js';

const migrationUrl = new URL('../migrations/001_projects.sql', import.meta.url);

try {
  const migration = await readFile(fileURLToPath(migrationUrl), 'utf8');
  await pool.query(migration);
  console.log('Project database migration completed.');
} catch (error) {
  console.error('Project database migration failed:', error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
