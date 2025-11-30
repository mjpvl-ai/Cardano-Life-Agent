import { useEffect, useState } from 'react';
import { CreditCard, Activity, ArrowUpRight, ArrowDownLeft, Copy } from 'lucide-react';
import { motion } from 'framer-motion';

const WalletView = () => {
    const [balance, setBalance] = useState(0);
    const [history, setHistory] = useState<any[]>([]);

    useEffect(() => {
        fetch('http://localhost:8000/wallet')
            .then(res => res.json())
            .then(data => setBalance(data))
            .catch(err => console.error(err));

        fetch('http://localhost:8000/history')
            .then(res => res.json())
            .then(data => setHistory(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-between items-center"
            >
                <h2 className="text-3xl font-bold">Wallet & Assets</h2>
                <button className="glass-panel px-4 py-2 rounded-lg text-sm hover:bg-white/10 transition-colors flex items-center">
                    <Copy size={16} className="mr-2" />
                    Copy Address
                </button>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Holographic Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="relative h-64 rounded-2xl overflow-hidden shadow-2xl group"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700 opacity-90"></div>
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay"></div>
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity duration-500"></div>

                    <div className="relative z-10 p-8 flex flex-col justify-between h-full text-white">
                        <div className="flex justify-between items-start">
                            <div className="glass-panel px-3 py-1 rounded-full text-xs font-mono border-white/20">
                                Masumi Network
                            </div>
                            <CreditCard size={32} className="opacity-80" />
                        </div>

                        <div>
                            <p className="text-blue-100 text-sm mb-1">Total Balance</p>
                            <h3 className="text-5xl font-bold tracking-tight">{balance.toLocaleString()} <span className="text-2xl opacity-70">₳</span></h3>
                        </div>

                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-xs text-blue-200 uppercase tracking-wider mb-1">Agent DID</p>
                                <p className="font-mono text-sm opacity-90">did:prism:7f8a...3b2c</p>
                            </div>
                            <div className="w-12 h-8 bg-white/20 rounded flex items-center justify-center">
                                <div className="w-6 h-4 border border-white/40 rounded-sm"></div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-4">
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center hover:bg-white/5 transition-colors group"
                    >
                        <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <ArrowDownLeft className="text-green-400" size={24} />
                        </div>
                        <span className="font-medium">Deposit</span>
                    </motion.button>
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center hover:bg-white/5 transition-colors group"
                    >
                        <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <ArrowUpRight className="text-red-400" size={24} />
                        </div>
                        <span className="font-medium">Withdraw</span>
                    </motion.button>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-card rounded-2xl overflow-hidden"
            >
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center">
                        <Activity className="mr-3 text-blue-400" size={20} />
                        <h3 className="font-semibold text-lg">On-Chain Decision Log</h3>
                    </div>
                    <button className="text-sm text-blue-400 hover:text-blue-300">View Explorer</button>
                </div>
                <div className="divide-y divide-white/5">
                    {history.length === 0 ? (
                        <div className="p-12 text-center text-slate-500">
                            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Activity className="text-slate-600" />
                            </div>
                            No transactions yet. Ask the agent to do something!
                        </div>
                    ) : (
                        history.map((item, idx) => (
                            <div key={idx} className="p-4 hover:bg-white/5 transition-colors group">
                                <div className="flex justify-between mb-1">
                                    <span className="font-medium text-white group-hover:text-blue-300 transition-colors">{item.action}</span>
                                    <span className="text-xs text-slate-400 font-mono">{new Date(item.timestamp * 1000).toLocaleString()}</span>
                                </div>
                                <div className="flex items-center text-xs font-mono text-slate-500">
                                    <span className="truncate max-w-md">Hash: {item.hash}</span>
                                    <Copy size={12} className="ml-2 opacity-0 group-hover:opacity-100 cursor-pointer hover:text-white transition-opacity" />
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default WalletView;
