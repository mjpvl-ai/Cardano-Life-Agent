import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Activity, ShieldCheck, Clock } from 'lucide-react';

const data = [
    { name: 'Mon', value: 4000 },
    { name: 'Tue', value: 3000 },
    { name: 'Wed', value: 5000 },
    { name: 'Thu', value: 2780 },
    { name: 'Fri', value: 1890 },
    { name: 'Sat', value: 2390 },
    { name: 'Sun', value: 3490 },
];

const StatCard = ({ title, value, subtext, icon: Icon, color, delay }: any) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        whileHover={{ scale: 1.02, translateY: -5 }}
        className="glass-card p-6 rounded-2xl relative overflow-hidden group"
    >
        <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity`}>
            <Icon size={100} className={color} />
        </div>
        <div className="relative z-10">
            <h3 className={`text-lg font-medium mb-1 ${color}`}>{title}</h3>
            <div className="text-4xl font-bold text-white mb-2 tracking-tight">{value}</div>
            <p className="text-sm text-slate-400">{subtext}</p>
        </div>
    </motion.div>
);

const Dashboard = () => {
    return (
        <div className="space-y-8">
            <header className="flex justify-between items-end">
                <div>
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400"
                    >
                        Welcome back, User
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-400 mt-2 font-light"
                    >
                        Your Personal AI Agent is active and monitoring the Masumi Network.
                    </motion.p>
                </div>
                <div className="glass-panel px-4 py-2 rounded-full flex items-center text-sm text-green-400">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
                    System Optimal
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    title="Financial Health"
                    value="Good"
                    subtext="Portfolio up 5.2% this week"
                    icon={TrendingUp}
                    color="text-blue-400"
                    delay={0.1}
                />
                <StatCard
                    title="Active Tasks"
                    value="3"
                    subtext="1 DAO Vote pending"
                    icon={Activity}
                    color="text-purple-400"
                    delay={0.2}
                />
                <StatCard
                    title="Privacy Status"
                    value="Secured"
                    subtext="Midnight ZK Proofs active"
                    icon={ShieldCheck}
                    color="text-teal-400"
                    delay={0.3}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-2 glass-card p-6 rounded-2xl"
                >
                    <h3 className="text-xl font-semibold mb-6 flex items-center">
                        <Activity className="mr-2 text-blue-400" size={20} />
                        Portfolio Performance
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" stroke="#64748b" />
                                <YAxis stroke="#64748b" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="glass-card p-6 rounded-2xl"
                >
                    <h3 className="text-xl font-semibold mb-6 flex items-center">
                        <Clock className="mr-2 text-purple-400" size={20} />
                        Recent Activity
                    </h3>
                    <ul className="space-y-4">
                        {[
                            { text: "Analyzed market trends for ADA", time: "2h ago", color: "bg-blue-500" },
                            { text: "Generated ZK Proof for medical", time: "5h ago", color: "bg-teal-500" },
                            { text: "Scheduled meeting with Advisor", time: "1d ago", color: "bg-purple-500" },
                            { text: "Voted on Catalyst Proposal #4", time: "2d ago", color: "bg-orange-500" },
                        ].map((item, idx) => (
                            <li key={idx} className="flex items-start p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                                <div className={`w-2 h-2 mt-2 rounded-full ${item.color} mr-3 shadow-[0_0_10px_rgba(255,255,255,0.3)]`}></div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">{item.text}</p>
                                    <span className="text-xs text-slate-500">{item.time}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
