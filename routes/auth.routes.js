// routes/auth.routes.js
import { Router } from 'express';
import { authController } from '../controllers/auth.controller.js';

const router = Router();

// POST /auth/login → Autenticar usuario
router.post('/login', authController.login);

export default router;