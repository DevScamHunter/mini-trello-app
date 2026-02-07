import { Router } from 'express';
import { requestCode, signup, signin } from '../controller/auth.controller';

export let authRoutes = Router();

authRoutes.post('/request-code', requestCode);
authRoutes.post('/signup', signup);
authRoutes.post('/signin', signin);
