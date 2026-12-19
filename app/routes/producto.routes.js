import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
    res.json([
        { id: 1, nombre: 'Pan', precio: 2500 },
        { id: 2, nombre: 'Buñuelo', precio: 1500 },
        { id: 3, nombre: 'Pandequeso', precio: 3000 }
    ]);
});

export default router;