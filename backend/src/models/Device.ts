import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['AC', 'Fan', 'Light', 'TV', 'Charger'], required: true },
  state: { type: String, enum: ['ON', 'OFF'], default: 'OFF' },
  mode: { type: String, enum: ['active', 'idle', 'sleep'], default: 'active' },
  powerUsageWatts: { type: Number, default: 0 },
  lastStateChange: { type: Date, default: Date.now },
}, { timestamps: true });

export const Device = mongoose.model('Device', deviceSchema);
