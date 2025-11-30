import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, Wallet, Settings as SettingsIcon } from 'lucide-react';
import Dashboard from './components/Dashboard';
import AgentChat from './components/AgentChat';
import WalletView from './components/WalletView';
import Settings from './components/Settings';
import clsx from 'clsx';

const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={clsx(
        "flex items-center p-3 rounded-xl transition-all duration-300 mb-2",
        isActive
          ? "bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
          : "text-slate-400 hover:bg-white/5 hover:text-white"
      )}
    >
      <Icon className={clsx("mr-3", isActive && "animate-pulse")} size={20} />
      <span className="font-medium">{label}</span>
    </Link>
  );
};

const Sidebar = () => {
  return (
    <div className="w-72 glass-panel m-4 rounded-2xl p-6 flex flex-col h-[calc(100vh-2rem)]">
      <div className="flex items-center mb-10 px-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mr-3 shadow-lg shadow-blue-500/20">
          <span className="text-xl font-bold text-white">CL</span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Cardano Life</h1>
          <p className="text-xs text-blue-400 font-medium">Agent Network</p>
        </div>
      </div>

      <nav className="flex-1">
        <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
        <NavItem to="/chat" icon={MessageSquare} label="Agent Chat" />
        <NavItem to="/wallet" icon={Wallet} label="Wallet" />
        <NavItem to="/settings" icon={SettingsIcon} label="Settings" />
      </nav>

      <div className="mt-auto p-4 rounded-xl bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-white/5">
        <div className="flex items-center mb-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse mr-2"></div>
          <span className="text-xs text-green-400 font-medium">Masumi Network Active</span>
        </div>
        <div className="text-[10px] text-slate-500">v1.0.0 • Connected</div>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="flex h-screen overflow-hidden text-white font-sans selection:bg-blue-500/30">
        <Sidebar />
        <div className="flex-1 overflow-auto p-8 relative">
          {/* Ambient Background Glow */}
          <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]">
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]"></div>
          </div>

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/chat" element={<AgentChat />} />
            <Route path="/wallet" element={<WalletView />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
