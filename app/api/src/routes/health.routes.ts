import { Router } from 'express';

export let healthRoutes = Router();

healthRoutes.get('/', (_req, res) => {
  res.json({ ok: true });
});
