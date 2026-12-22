import { Router } from 'express';
import { z } from 'zod';
import { pool } from '../db.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
const projectFilters = ['Featured', 'Freelance', 'Web App', 'Mobile', 'Design', 'E-Commerce'];
const projectVisuals = ['documents', 'game', 'website', 'mobile', 'storefront', 'dashboard'];
const projectScenes = ['archive', 'document', 'game'];
const publicColumns = `
  slug,
  name,
  category,
  filters,
  visual,
  preview_title AS "previewTitle",
  scene,
  is_concept_demo AS "isConceptDemo",
  description,
  focus,
  sort_order AS "sortOrder"
`;
const adminColumns = `${publicColumns}, is_active AS "isActive", updated_at AS "updatedAt"`;

const projectSchema = z.object({
  slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(80),
  filters: z.array(z.enum(projectFilters)).min(1).max(projectFilters.length),
  visual: z.enum(projectVisuals),
  previewTitle: z.string().trim().min(2).max(120),
  scene: z.enum(projectScenes),
  isConceptDemo: z.boolean(),
  description: z.string().trim().min(20).max(1000),
  focus: z.array(z.string().trim().min(2).max(120)).min(1).max(8),
  isActive: z.boolean(),
  sortOrder: z.number().int().min(1).max(999),
}).strict();

function formatProject(row) {
  return { ...row, number: String(row.sortOrder).padStart(2, '0') };
}

function parseProject(req, res) {
  const parsed = projectSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: 'Please check the project fields.', errors: parsed.error.flatten().fieldErrors });
    return null;
  }
  return parsed.data;
}

function projectValues(project) {
  return [
    project.slug,
    project.name,
    project.category,
    project.filters,
    project.visual,
    project.previewTitle,
    project.scene,
    project.isConceptDemo,
    project.description,
    project.focus,
    project.isActive,
    project.sortOrder,
  ];
}

router.get('/', async (_req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT ${publicColumns} FROM projects WHERE is_active = TRUE ORDER BY sort_order ASC, name ASC`
    );
    res.json({ projects: rows.map(formatProject) });
  } catch (error) {
    next(error);
  }
});

router.get('/admin', requireAdmin, async (_req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT ${adminColumns} FROM projects ORDER BY sort_order ASC, name ASC`
    );
    res.json({ projects: rows.map(formatProject) });
  } catch (error) {
    next(error);
  }
});

router.post('/', requireAdmin, async (req, res, next) => {
  const project = parseProject(req, res);
  if (!project) return;

  try {
    const { rows } = await pool.query(
      `INSERT INTO projects (
        slug, name, category, filters, visual, preview_title, scene, is_concept_demo,
        description, focus, is_active, sort_order
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
      RETURNING ${adminColumns}`,
      projectValues(project)
    );
    res.status(201).json({ project: formatProject(rows[0]) });
  } catch (error) {
    if (error.code === '23505') return res.status(409).json({ message: 'A project with that slug already exists.' });
    next(error);
  }
});

router.put('/:slug', requireAdmin, async (req, res, next) => {
  const project = parseProject(req, res);
  if (!project) return;

  try {
    const { rows } = await pool.query(
      `UPDATE projects SET
        slug=$1, name=$2, category=$3, filters=$4, visual=$5, preview_title=$6, scene=$7,
        is_concept_demo=$8, description=$9, focus=$10, is_active=$11, sort_order=$12, updated_at=NOW()
       WHERE slug=$13
       RETURNING ${adminColumns}`,
      [...projectValues(project), req.params.slug]
    );
    if (!rows.length) return res.status(404).json({ message: 'Project not found.' });
    res.json({ project: formatProject(rows[0]) });
  } catch (error) {
    if (error.code === '23505') return res.status(409).json({ message: 'A project with that slug already exists.' });
    next(error);
  }
});

router.delete('/:slug', requireAdmin, async (req, res, next) => {
  try {
    const result = await pool.query('DELETE FROM projects WHERE slug=$1 RETURNING slug', [req.params.slug]);
    if (!result.rowCount) return res.status(404).json({ message: 'Project not found.' });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

export default router;
