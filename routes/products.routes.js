
import { Router } from 'express';
import { productsController } from '../controllers/products.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = Router();


router.get('/', productsController.getAll);        
router.get('/:id', productsController.getById);    


router.post('/create', authenticateToken, productsController.create);   
router.delete('/:id', authenticateToken, productsController.delete);    

export default router;