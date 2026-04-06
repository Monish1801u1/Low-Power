import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'motion/react';
import { Activity, Zap, DollarSign, Plug } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const CardFrame = ({ children, delay }: { children: React.ReactNode, delay: number }) => (
  <motion.div 
    whileHover={{ y: -5, scale: 1.02 }}
    initial={{ opacity: 0, y: 20 }} 
    animate={{ opacity: 1, y: 0 }} 
    transition={{ delay, duration: 0.4 }} 
    className="bg-slate-800/40 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] relative overflow-hidden group"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    {children}
  </motion.div>
);

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [devices, setDevices] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [analyticsRes, devicesRes] = await Promise.all([
          axios.get('/api/analytics'),
          axios.get('/api/devices')
        ]);
        setData(analyticsRes.data);
        setDevices(devicesRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 4000);
    return () => clearInterval(interval);
  }, []);

  if (!data) return <div className="flex justify-center items-center h-64 text-blue-400 font-bold animate-pulse">Initializing Dashboard Data...</div>;

  const activeDevices = devices.filter(d => d.mode === 'active').length;
  const sleepingDevices = devices.filter(d => d.mode === 'sleep').length;
  const idleDevices = devices.filter(d => d.mode === 'idle').length;
  const currentTotalWatts = devices.reduce((sum, d) => sum + d.powerUsageWatts, 0);

  const chartData = {
    labels: data.dailyAggregated?.map((d: any) => d._id) || [],
    datasets: [
      {
        fill: true,
        label: 'Power Consumption (KWh)',
        data: data.dailyAggregated?.map((d: any) => d.totalKWh) || [],
        borderColor: '#60a5fa',
        backgroundColor: (context: any) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 400);
          gradient.addColorStop(0, 'rgba(96, 165, 250, 0.5)');
          gradient.addColorStop(1, 'rgba(96, 165, 250, 0.0)');
          return gradient;
        },
        tension: 0.4,
        pointBackgroundColor: '#2563eb',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#2563eb',
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' as const, labels: { color: '#94a3b8', font: { family: 'Inter', weight: 'bold' as const } } },
    },
    scales: {
      x: { ticks: { color: '#64748b' }, grid: { color: '#1e293b' } },
      y: { ticks: { color: '#64748b' }, grid: { color: '#1e293b' } }
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight mb-2">Facility Overview</h1>
          <p className="text-slate-400 font-medium">Real-time performance metrics and intelligent routing analytics.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <CardFrame delay={0.1}>
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 blur-md opacity-40"></div>
              <div className="bg-slate-800 border border-blue-500/30 p-3.5 rounded-xl relative z-10"><Activity className="w-7 h-7 text-blue-400" /></div>
            </div>
            <div>
              <p className="text-xs text-blue-400 uppercase tracking-widest font-bold mb-1">Live Load</p>
              <h3 className="text-3xl font-black text-white">{currentTotalWatts.toFixed(0)} <span className="text-lg text-slate-500">W</span></h3>
            </div>
          </div>
        </CardFrame>
        
        <CardFrame delay={0.2}>
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500 blur-md opacity-40"></div>
              <div className="bg-slate-800 border border-emerald-500/30 p-3.5 rounded-xl relative z-10"><Zap className="w-7 h-7 text-emerald-400" /></div>
            </div>
            <div>
              <p className="text-xs text-emerald-400 uppercase tracking-widest font-bold mb-1">Billing Cycle</p>
              <h3 className="text-3xl font-black text-white">{data.monthlyTotal.toFixed(2)} <span className="text-lg text-slate-500">KWh</span></h3>
            </div>
          </div>
        </CardFrame>

        <CardFrame delay={0.3}>
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="absolute inset-0 bg-purple-500 blur-md opacity-40"></div>
              <div className="bg-slate-800 border border-purple-500/30 p-3.5 rounded-xl relative z-10"><DollarSign className="w-7 h-7 text-purple-400" /></div>
            </div>
            <div>
              <p className="text-xs text-purple-400 uppercase tracking-widest font-bold mb-1">Estimated Cost</p>
              <h3 className="text-3xl font-black text-white">${data.estimatedBill.toFixed(2)}</h3>
            </div>
          </div>
        </CardFrame>

        <CardFrame delay={0.4}>
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500 blur-md opacity-40"></div>
              <div className="bg-slate-800 border border-orange-500/30 p-3.5 rounded-xl relative z-10"><Plug className="w-7 h-7 text-orange-400" /></div>
            </div>
            <div>
              <p className="text-xs text-orange-400 uppercase tracking-widest font-bold mb-1">Fleet State</p>
              <p className="text-sm font-semibold mt-1">
                <span className="text-emerald-400 mr-2 border-r border-slate-600/50 pr-2">{activeDevices} Act</span> 
                <span className="text-amber-400 mr-2 border-r border-slate-600/50 pr-2">{idleDevices} Idl</span> 
                <span className="text-slate-400">{sleepingDevices} Slp</span>
              </p>
            </div>
          </div>
        </CardFrame>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-slate-800/40 backdrop-blur-xl p-8 rounded-3xl border border-white/5 shadow-2xl mt-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <Activity className="w-48 h-48" />
        </div>
        <h2 className="text-2xl font-black text-white mb-8 relative z-10 tracking-tight">Daily Consumption Flow</h2>
        <div className="h-[450px] relative z-10 bg-slate-900/50 p-6 rounded-2xl border border-white/5 shadow-inner">
          {data.dailyAggregated && data.dailyAggregated.length > 0 ? (
             <Line data={chartData} options={chartOptions} />
          ) : (
            <div className="h-full flex items-center justify-center">
                <div className="text-slate-500 flex flex-col items-center gap-3">
                   <Zap className="w-10 h-10 animate-bounce text-slate-600" />
                   <p className="font-semibold text-lg tracking-wide">Synthesizing Network Data...</p>
                </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
