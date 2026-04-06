import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, LogOut, Activity, Clock } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItemClass = (path: string) => 
    `flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 font-bold tracking-wide ${
      location.pathname === path 
        ? 'bg-blue-500/10 text-blue-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_20px_rgba(59,130,246,0.15)] border border-blue-500/20' 
        : 'text-slate-400 hover:text-white hover:bg-slate-800/50 hover:border-slate-700/50 border border-transparent'
    }`;

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0B1120]/80 border-b border-white/5 shadow-2xl">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 flex items-center gap-2 tracking-tighter hover:opacity-90 transition-opacity">
          <Activity className="w-8 h-8 text-blue-500" />
          SmartPower
        </Link>
        <div className="flex items-center gap-2">
          <Link to="/" className={navItemClass('/')}>
            <Home className="w-4 h-4" /> Dashboard
          </Link>
          <Link to="/devices" className={navItemClass('/devices')}>
            <Activity className="w-4 h-4" /> Devices
          </Link>
          <Link to="/history" className={navItemClass('/history')}>
            <Clock className="w-4 h-4" /> History
          </Link>
          <div className="flex items-center gap-4 ml-6 pl-6 border-l border-slate-700/50">
            <div className="bg-slate-800/50 px-4 py-1.5 rounded-full border border-white/5 flex items-center gap-2 shadow-inner">
               <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
               <span className="text-sm text-slate-200 font-semibold">{user?.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-all duration-300"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
