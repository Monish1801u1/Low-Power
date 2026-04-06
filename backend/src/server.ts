import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { startSimulationInterval } from './simulation/deviceSimulation';

import authRoutes from './routes/authRoutes';
import deviceRoutes from './routes/deviceRoutes';
import analyticsRoutes from './routes/analyticsRoutes';
import seedRoutes from './routes/seedRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Smart Home Backend is running (In-Memory)' });
});

app.use('/api/auth', authRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/seed', seedRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} with Dummy In-Memory Data`);
  startSimulationInterval();
});
