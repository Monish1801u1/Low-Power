import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { store } from '../store';

export const getDevices = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const devices = store.devices.filter(d => d.userId === req.user.id);
    res.json(devices);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const toggleDevice = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const device = store.devices.find(d => d._id === id && d.userId === req.user.id);
    if (!device) {
      res.status(404).json({ message: 'Device not found' });
      return;
    }
    device.state = device.state === 'ON' ? 'OFF' : 'ON';
    if (device.state === 'OFF') {
      device.powerUsageWatts = 0;
      device.mode = 'idle';
    } else {
      device.mode = 'active';
      switch(device.type) {
        case 'AC': device.powerUsageWatts = 1500; break;
        case 'Fan': device.powerUsageWatts = 70; break;
        case 'Light': device.powerUsageWatts = 20; break;
        case 'TV': device.powerUsageWatts = 150; break;
        case 'Charger': device.powerUsageWatts = 15; break;
      }
    }
    device.lastStateChange = new Date();
    res.json(device);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const changeMode = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { mode } = req.body;
    const device = store.devices.find(d => d._id === id && d.userId === req.user.id);
    if (!device) {
      res.status(404).json({ message: 'Device not found' });
      return;
    }
    if (device.state === 'OFF') {
      res.status(400).json({ message: 'Device is OFF' });
      return;
    }
    device.mode = mode;
    let basePower = 0;
    switch(device.type) {
        case 'AC': basePower = 1500; break;
        case 'Fan': basePower = 70; break;
        case 'Light': basePower = 20; break;
        case 'TV': basePower = 150; break;
        case 'Charger': basePower = 15; break;
    }

    if (mode === 'idle') device.powerUsageWatts = basePower * 0.5;
    else if (mode === 'sleep') device.powerUsageWatts = basePower * 0.1;
    else device.powerUsageWatts = basePower;

    device.lastStateChange = new Date();
    res.json(device);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
