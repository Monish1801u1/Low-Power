import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { store } from '../store';

export const getAnalytics = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userLogs = store.usageLogs
      .filter(l => l.userId === req.user.id)
      .sort((a,b) => b.recordedAt.getTime() - a.recordedAt.getTime())
      .slice(0, 50);
      
    const currentMonth = new Date();
    currentMonth.setDate(1);
    currentMonth.setHours(0,0,0,0);
    
    let totalKWh = 0;
    const dailyMap: Record<string, number> = {};

    store.usageLogs.filter(l => l.userId === req.user.id && l.recordedAt >= currentMonth).forEach(log => {
      totalKWh += log.powerConsumedKWh;
      const dateStr = log.recordedAt.toISOString().split('T')[0];
      if(!dailyMap[dateStr]) dailyMap[dateStr] = 0;
      dailyMap[dateStr] += log.powerConsumedKWh;
    });

    const dailyAggregated = Object.keys(dailyMap).sort().map(key => ({
      _id: key,
      totalKWh: dailyMap[key]
    }));

    const ratePerKWh = 0.15;
    const estimatedBill = totalKWh * ratePerKWh;
    
    res.json({ logs: userLogs, monthlyTotal: totalKWh, estimatedBill, dailyAggregated });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
