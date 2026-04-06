import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

export default function History() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await axios.get('/api/analytics');
        setLogs(res.data.logs);
      } catch (error) {
        console.error('Error fetching logs:', error);
      }
    };
    fetchLogs();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Clock className="w-8 h-8 text-green-400" />
        <h1 className="text-2xl font-bold text-white">Usage Logs</h1>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-400">
            <thead className="bg-slate-700/50 text-xs uppercase text-slate-300">
              <tr>
                <th className="px-6 py-4">Time</th>
                <th className="px-6 py-4">Device ID</th>
                <th className="px-6 py-4">Mode at Record</th>
                <th className="px-6 py-4">Power Consumed (KWh)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700 whitespace-nowrap">
              {logs.length > 0 ? logs.map((log, index) => (
                <tr key={index} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4">{new Date(log.recordedAt).toLocaleString()}</td>
                  <td className="px-6 py-4 font-mono text-xs">{log.deviceId}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        log.modeAtRecord === 'active' ? 'bg-blue-500/20 text-blue-400' : 
                        log.modeAtRecord === 'idle' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-slate-500/20 text-slate-400'
                    }`}>
                      {log.modeAtRecord ? log.modeAtRecord.toUpperCase() : 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-green-400">
                    +{log.powerConsumedKWh.toFixed(5)} KWh
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                    No logs recorded yet. Let the simulation run.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
