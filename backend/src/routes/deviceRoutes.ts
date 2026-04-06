import express from 'express';
import { getDevices, toggleDevice, changeMode } from '../controllers/deviceController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.use(protect);
router.get('/', getDevices);
router.put('/:id/toggle', toggleDevice);
router.put('/:id/mode', changeMode);

export default router;
