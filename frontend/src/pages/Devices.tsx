import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Power, PowerOff, Settings, Thermometer, Wind, Lightbulb, Tv, BatteryCharging } from 'lucide-react';

const getIcon = (type: string, active: boolean) => {
  const props = { className: `w-8 h-8 ${active ? 'text-white' : 'text-slate-400 transition-colors'}` };
  switch(type) {
    case 'AC': return <Thermometer {...props} />;
    case 'Fan': return <Wind {...props} />;
    case 'Light': return <Lightbulb {...props} />;
    case 'TV': return <Tv {...props} />;
    case 'Charger': return <BatteryCharging {...props} />;
    default: return <Settings {...props} />;
  }
};

export default function Devices() {
  const [devices, setDevices] = useState<any[]>([]);

  const fetchDevices = async () => {
    try {
      const res = await axios.get('/api/devices');
      setDevices(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDevices();
    const interval = setInterval(fetchDevices, 2000); // Poll faster for the UI bouncy effect
    return () => clearInterval(interval);
  }, []);

  const toggleDevice = async (id: string, currentState: string) => {
    try {
        setDevices(devices.map(d => d._id === id ? { ...d, state: currentState === 'ON' ? 'OFF' : 'ON' } : d));
        await axios.put(`/api/devices/${id}/toggle`);
        fetchDevices();
    } catch (err) {
        console.error(err);
    }
  };

  const changeMode = async (id: string, mode: string) => {
    try {
      setDevices(devices.map(d => d._id === id ? { ...d, mode } : d));
      await axios.put(`/api/devices/${id}/mode`, { mode });
      fetchDevices();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight mb-2">Device Matrix</h1>
          <p className="text-slate-400 font-medium">Control panels and autonomic power optimization routing.</p>
        </div>
        <div className="flex gap-2">
            <span className="flex items-center gap-2 bg-slate-800/80 backdrop-blur px-4 py-2 rounded-xl border border-blue-500/30 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_rgb(59,130,246)]"></span>
                <span className="text-sm font-bold tracking-wide">Sync Live</span>
            </span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {devices.map((device, index) => {
            const isON = device.state === 'ON';
            return (
              <motion.div 
                key={device._id}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className={`p-6 rounded-3xl border backdrop-blur-xl transition-all duration-500 shadow-2xl relative overflow-hidden group ${
                    isON 
                    ? 'bg-gradient-to-b from-blue-900/40 to-slate-900/80 border-blue-500/40 shadow-[0_10px_40px_rgba(59,130,246,0.15)]' 
                    : 'bg-slate-800/60 border-white/5 hover:border-white/10'
                }`}
              >
                  {isON && (
                     <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500 rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
                  )}

                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div className={`p-4 rounded-2xl transition-colors duration-500 ${isON ? 'bg-blue-500/20 shadow-inner border border-blue-500/30' : 'bg-slate-700/50 border border-transparent'}`}>
                    {getIcon(device.type, isON)}
                  </div>
                  <button 
                    onClick={() => toggleDevice(device._id, device.state)}
                    className={`p-4 rounded-2xl transition-all duration-300 ${
                        isON 
                        ? 'bg-gradient-to-b from-blue-400 to-blue-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.6)] hover:shadow-[0_0_30px_rgba(59,130,246,0.8)]' 
                        : 'bg-slate-700/80 text-slate-400 hover:bg-slate-600 hover:text-white border border-white/5'
                    }`}
                  >
                    {isON ? <Power className="w-6 h-6" /> : <PowerOff className="w-6 h-6" />}
                  </button>
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{device.name}</h3>
                  
                  {isON && (
                    <div className="flex gap-2 mb-6">
                      {['active', 'idle', 'sleep'].map((modeOption) => {
                          const isActiveMode = device.mode === modeOption;
                          return (
                            <button
                              key={modeOption}
                              onClick={() => changeMode(device._id, modeOption)}
                              className={`text-xs px-3 py-1.5 rounded-lg transition-all font-bold tracking-wider uppercase ${
                                isActiveMode 
                                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40 shadow-inner' 
                                  : 'bg-slate-800/80 hover:bg-slate-700 text-slate-400 border border-white/5'
                              }`}
                            >
                              {modeOption}
                            </button>
                          )
                      })}
                    </div>
                  )}

                  <div className="flex justify-between items-end mt-4 p-4 rounded-xl bg-slate-900/50 border border-white/5">
                    <div className="space-y-1">
                        <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest flex items-center gap-2">
                                Mode
                        </p>
                        <span className={`inline-block px-2.5 py-1 rounded text-xs font-black tracking-widest uppercase shadow-inner ${
                                    device.mode === 'active' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 
                                    device.mode === 'idle' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 
                                    'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                                }`}>{device.mode}</span>
                    </div>
                    <div className="text-right flex flex-col justify-end items-end h-full">
                        <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest mb-1">Draw</p>
                        <div className="flex items-center gap-2">
                            {isON && (
                                <div className="flex gap-1" title="Oscillating load">
                                    <span className="w-1 h-3 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0ms'}}></span>
                                    <span className="w-1 h-5 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '150ms'}}></span>
                                    <span className="w-1 h-2 bg-blue-300 rounded-full animate-pulse" style={{animationDelay: '300ms'}}></span>
                                </div>
                            )}
                            <span className="text-white font-mono font-bold text-lg">{device.powerUsageWatts.toFixed(0)} W</span>
                        </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {devices.length === 0 && (
         <div className="text-center mt-32 text-slate-400 flex flex-col items-center bg-slate-800/30 p-12 rounded-3xl border border-white/5 backdrop-blur-sm max-w-lg mx-auto">
           <Activity className="w-16 h-16 mb-6 text-slate-600 animate-pulse" />
           <p className="mb-6 font-medium text-lg">Your grid is empty. Initialize the network with base virtual hardware.</p>
           <button 
             onClick={async () => {
               await axios.post('/api/seed');
               fetchDevices();
             }}
             className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl hover:from-blue-500 hover:to-indigo-500 text-white font-bold shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-1"
           >
             Initialize Hardware Core
           </button>
         </div>
      )}
    </div>
  );
}
