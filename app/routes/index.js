import { Router } from 'express';
import productoRoutes from './producto.routes.js';
import homeRoutes from './home.routes.js';

const router = Router();

router.use('/', homeRoutes);
router.use('/productos', productoRoutes);

export default router;