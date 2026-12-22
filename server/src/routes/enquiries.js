import { Router } from 'express';
import { z } from 'zod';
import { pool } from '../db.js';
import { requireAdmin } from '../middleware/auth.js';
const router = Router();
const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(30).optional().default(''),
  company: z.string().trim().max(120).optional().default(''),
  service: z.string().trim().min(2).max(100),
  budget: z.string().trim().max(60).optional().default(''),
  timeline: z.string().trim().max(60).optional().default(''),
  message: z.string().trim().min(10).max(5000),
  website: z.string().max(0).optional().default('')
});
router.post('/', async (req, res, next) => {
  try {
    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: 'Please check the form fields.', errors: parsed.error.flatten().fieldErrors });
    const { name,email,phone,company,service,budget,timeline,message } = parsed.data;
    const result = await pool.query(
      `INSERT INTO enquiries (name,email,phone,company,service,budget,timeline,message)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id, created_at`,
      [name,email,phone,company,service,budget,timeline,message]
    );
    res.status(201).json({ message: 'Thank you. Your project enquiry has been received.', enquiryId: result.rows[0].id });
  } catch (err) { next(err); }
});
router.get('/', requireAdmin, async (req,res,next) => {
  try {
    const { rows } = await pool.query('SELECT id,name,email,phone,company,service,budget,timeline,message,status,created_at FROM enquiries ORDER BY created_at DESC LIMIT 500');
    res.json({ enquiries: rows });
  } catch(err) { next(err); }
});
router.patch('/:id/status', requireAdmin, async (req,res,next) => {
  try {
    const id = Number(req.params.id);
    const allowed = ['new','contacted','in_progress','closed','spam'];
    if (!Number.isInteger(id) || !allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid enquiry ID or status.' });
    const result = await pool.query('UPDATE enquiries SET status=$1, updated_at=NOW() WHERE id=$2 RETURNING id,status', [req.body.status,id]);
    if (!result.rowCount) return res.status(404).json({ message: 'Enquiry not found.' });
    res.json({ enquiry: result.rows[0] });
  } catch(err) { next(err); }
});
router.delete('/:id', requireAdmin, async (req,res,next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ message: 'Invalid enquiry ID.' });
    const result = await pool.query('DELETE FROM enquiries WHERE id=$1 RETURNING id',[id]);
    if (!result.rowCount) return res.status(404).json({ message: 'Enquiry not found.' });
    res.status(204).end();
  } catch(err) { next(err); }
});
export default router;
