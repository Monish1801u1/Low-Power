import express, { Request, Response } from 'express';
import { protect, AuthRequest } from '../middleware/authMiddleware';
import { store } from '../store';

const router = express.Router();
const generateId = () => Math.random().toString(36).substring(2, 9);

router.post('/', protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Remove existing
    store.devices = store.devices.filter(d => d.userId !== req.user.id);

    const newDevices = [
      { _id: generateId(), userId: req.user.id, name: 'Living Room AC', type: 'AC', state: 'OFF', mode: 'idle', powerUsageWatts: 0, lastStateChange: new Date() },
      { _id: generateId(), userId: req.user.id, name: 'Bedroom Fan', type: 'Fan', state: 'OFF', mode: 'idle', powerUsageWatts: 0, lastStateChange: new Date() },
      { _id: generateId(), userId: req.user.id, name: 'Kitchen Light', type: 'Light', state: 'OFF', mode: 'idle', powerUsageWatts: 0, lastStateChange: new Date() },
      { _id: generateId(), userId: req.user.id, name: 'Living Room TV', type: 'TV', state: 'OFF', mode: 'idle', powerUsageWatts: 0, lastStateChange: new Date() },
      { _id: generateId(), userId: req.user.id, name: 'Phone Charger', type: 'Charger', state: 'OFF', mode: 'idle', powerUsageWatts: 0, lastStateChange: new Date() }
    ];
    
    store.devices.push(...newDevices);
    
    res.json({ message: 'Devices seeded successfully', devices: newDevices });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

export default router;
