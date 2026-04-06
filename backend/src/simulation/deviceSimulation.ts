import { store } from '../store';

export const runSimulation = async () => {
  try {
    const activeDevices = store.devices.filter(d => d.state === 'ON');
    const now = new Date();
    
    for (const device of activeDevices) {
      const inactivems = now.getTime() - device.lastStateChange.getTime();
      const inactiveSeconds = inactivems / 1000;
      
      let modeChanged = false;
      if (device.mode === 'active' && inactiveSeconds > 20) {
        device.mode = 'idle';
        device.powerUsageWatts *= 0.5;
        device.lastStateChange = now;
        modeChanged = true;
      } 
      else if (device.mode === 'idle' && inactiveSeconds > 40) {
        device.mode = 'sleep';
        device.powerUsageWatts /= 5; 
        device.lastStateChange = now;
        modeChanged = true;
      }
      
      // Add +/- 3% power fluctuation jitter for realism unless it's zero
      if (device.powerUsageWatts > 0 && !modeChanged) {
          const jitter = device.powerUsageWatts * 0.03 * (Math.random() * 2 - 1);
          device.powerUsageWatts += jitter;
          // Constrain bounds so it doesn't drift endlessly to 0 or inf
          if (device.powerUsageWatts < 1) device.powerUsageWatts = 1;
      }

      const hours = 5 / 3600; // representing a 5 second timeframe
      const consumedKWh = (device.powerUsageWatts / 1000) * hours;
      
      if (consumedKWh > 0) {
        store.usageLogs.push({
          userId: device.userId,
          deviceId: device._id,
          recordedAt: now,
          powerConsumedKWh: consumedKWh,
          modeAtRecord: device.mode
        });
      }
    }
  } catch (error) {
    console.error('Simulation error:', error);
  }
};

export const startSimulationInterval = () => {
  setInterval(runSimulation, 5000); // 5 seconds interval for hyper realistic bouncy UI
};
