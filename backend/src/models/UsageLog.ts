import mongoose from 'mongoose';

const usageLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  deviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Device', required: true },
  recordedAt: { type: Date, required: true, default: Date.now },
  powerConsumedKWh: { type: Number, required: true }, // Incremental consumption in KWh during the short period
  modeAtRecord: { type: String }, // Optional to track what mode it was in
}, { timestamps: true });

export const UsageLog = mongoose.model('UsageLog', usageLogSchema);
