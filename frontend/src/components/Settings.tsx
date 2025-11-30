import { Shield, Eye, Lock, Bell, Moon, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const Toggle = ({ active, onToggle }: { active: boolean, onToggle: () => void }) => (
    <div
        onClick={onToggle}
        className={`w-12 h-7 rounded-full p-1 cursor-pointer transition-colors duration-300 ${active ? 'bg-blue-600' : 'bg-slate-700'}`}
    >
        <motion.div
            layout
            className="w-5 h-5 bg-white rounded-full shadow-md"
            initial={false}
            animate={{ x: active ? 20 : 0 }}
        />
    </div>
);

const SettingSection = ({ title, icon: Icon, children, delay }: any) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="glass-card rounded-2xl p-6 mb-6"
    >
        <h3 className="text-xl font-semibold mb-6 flex items-center">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mr-3">
                <Icon className="text-blue-400" size={20} />
            </div>
            {title}
        </h3>
        <div className="space-y-4">
            {children}
        </div>
    </motion.div>
);

const Settings = () => {
    const [zkProofs, setZkProofs] = useState({ solvency: true, health: false });
    const [notifications, setNotifications] = useState(true);

    return (
        <div className="max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h2 className="text-3xl font-bold">Settings & Privacy</h2>
                <p className="text-slate-400 mt-2">Manage your agent's autonomy and data visibility.</p>
            </motion.div>

            <SettingSection title="Data Sovereignty" icon={Shield} delay={0.1}>
                <div className="glass-panel p-4 rounded-xl border border-white/5">
                    <p className="text-slate-300 mb-4 text-sm leading-relaxed">
                        Your data is encrypted and stored on IPFS. Only your DID has the keys to decrypt it.
                        The Masumi Network cannot access your raw data without explicit permission.
                    </p>
                    <div className="flex items-center space-x-4">
                        <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors text-sm font-medium">
                            View Stored Data
                        </button>
                        <button className="text-red-400 hover:bg-red-500/10 px-4 py-2 rounded-lg transition-colors text-sm font-medium">
                            Purge All Data
                        </button>
                    </div>
                </div>
            </SettingSection>

            <SettingSection title="Midnight ZK Proofs" icon={Eye} delay={0.2}>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div>
                        <div className="font-medium text-white">Financial Solvency Proof</div>
                        <div className="text-sm text-slate-400 mt-1">Prove you have &gt; 1000 ADA without revealing balance</div>
                    </div>
                    <Toggle active={zkProofs.solvency} onToggle={() => setZkProofs(p => ({ ...p, solvency: !p.solvency }))} />
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div>
                        <div className="font-medium text-white">Health Status Proof</div>
                        <div className="text-sm text-slate-400 mt-1">Prove fitness for insurance without sharing medical records</div>
                    </div>
                    <Toggle active={zkProofs.health} onToggle={() => setZkProofs(p => ({ ...p, health: !p.health }))} />
                </div>
            </SettingSection>

            <SettingSection title="Agent Preferences" icon={Bot} delay={0.3}>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                    <div className="flex items-center">
                        <Bell size={18} className="mr-3 text-slate-400" />
                        <span className="text-slate-200">Push Notifications</span>
                    </div>
                    <Toggle active={notifications} onToggle={() => setNotifications(!notifications)} />
                </div>
            </SettingSection>
        </div>
    );
};

// Helper component for the icon
const Bot = ({ size, className }: any) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
    </svg>
);

export default Settings;
