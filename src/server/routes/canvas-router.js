import { Router } from 'express';
import canvasController from '../controllers/canvas-controller.js';

const router = new Router();

router.post('/image', canvasController.uploadImage);
router.get('/image', canvasController.getImage);

export default router;