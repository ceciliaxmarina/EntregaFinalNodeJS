// routes/products.routes.js
import { Router } from 'express';
import { productsController } from '../controllers/products.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = Router();

// ✅ Rutas PÚBLICAS (no requieren token)
router.get('/', productsController.getAll);        // GET /api/products
router.get('/:id', productsController.getById);    // GET /api/products/:id

// 🔐 Rutas PROTEGIDAS (requieren token válido)
router.post('/create', authenticateToken, productsController.create);   // POST /api/products/create
router.delete('/:id', authenticateToken, productsController.delete);    // DELETE /api/products/:id

export default router;