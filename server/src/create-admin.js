import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { pool } from './db.js';
dotenv.config();
const [email, password, ...nameParts] = process.argv.slice(2);
const fullName = nameParts.join(' ') || 'Raven Administrator';
if (!email || !password || password.length < 12) {
  console.error('Usage: npm run create-admin -- admin@example.com "StrongPassword12!" "Admin Name"');
  process.exit(1);
}
try {
  const hash = await bcrypt.hash(password, 12);
  await pool.query(`INSERT INTO admins(email,password_hash,full_name) VALUES($1,$2,$3)
    ON CONFLICT(email) DO UPDATE SET password_hash=EXCLUDED.password_hash, full_name=EXCLUDED.full_name`,[email,hash,fullName]);
  console.log(`Admin account ready: ${email}`);
} catch(err) { console.error(err.message); process.exitCode=1; }
finally { await pool.end(); }
