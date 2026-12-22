import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { pool } from './db.js';
import enquiriesRouter from './routes/enquiries.js';
import authRouter from './routes/auth.js';
import projectsRouter from './routes/projects.js';
dotenv.config();
const app = express();
const port = Number(process.env.PORT || 5000);
app.use(helmet());
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit:'32kb' }));
app.use('/api', rateLimit({ windowMs:15*60*1000, limit:150, standardHeaders:true, legacyHeaders:false }));
app.get('/api/health', async (_req,res) => {
  try { await pool.query('SELECT 1'); res.json({ status:'ok', database:'connected' }); }
  catch { res.status(503).json({ status:'error', database:'unavailable' }); }
});
app.use('/api/enquiries', enquiriesRouter);
app.use('/api/auth', authRouter);
app.use('/api/projects', projectsRouter);
app.use((req,res) => res.status(404).json({ message:'API route not found.' }));
app.use((err,_req,res,_next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message:'Request body must be valid JSON.' });
  }
  console.error(err);
  return res.status(500).json({ message:'An unexpected server error occurred.' });
});
app.listen(port, () => console.log(`Raven API listening on http://localhost:${port}`));
