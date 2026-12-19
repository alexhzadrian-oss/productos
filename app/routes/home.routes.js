import { Router } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();

router.get('/', (req, res) => {
    res.send('Hola, bienvenidos a la panaderia rico pan');
});

router.get('/catalogo', (req, res) => {
    res.sendFile(path.join(__dirname, '..', '..', 'catalogo.html'));
});

export default router;