import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { pool } from '../db.js';
import { requireAdmin } from '../middleware/auth.js';
const router = Router();
router.post('/login', async (req,res,next) => {
  try {
    const schema = z.object({ email:z.string().email(), password:z.string().min(1).max(200) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message:'Enter a valid email and password.' });
    const { email,password } = parsed.data;
    const result = await pool.query('SELECT id,email,password_hash,full_name FROM admins WHERE lower(email)=lower($1)',[email]);
    const admin = result.rows[0];
    if (!admin || !(await bcrypt.compare(password,admin.password_hash))) return res.status(401).json({ message:'Incorrect email or password.' });
    const token = jwt.sign({ sub:admin.id, email:admin.email, name:admin.full_name, role:'admin' },process.env.JWT_SECRET,{ expiresIn:process.env.JWT_EXPIRES_IN || '8h' });
    res.json({ token, admin:{ id:admin.id,email:admin.email,name:admin.full_name } });
  } catch(err) { next(err); }
});
router.get('/me', requireAdmin, (req,res) => res.json({ admin:{ id:req.admin.sub,email:req.admin.email,name:req.admin.name } }));
export default router;
