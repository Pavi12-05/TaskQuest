import React from 'react';
import Navbar from '../../components/Navbar';
import {
    LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Legend, Cell, PieChart, Pie
} from 'recharts';
import { motion } from 'framer-motion';

const data = [
    { name: 'Mon', xp: 400, tasks: 4 },
    { name: 'Tue', xp: 300, tasks: 3 },
    { name: 'Wed', xp: 600, tasks: 6 },
    { name: 'Thu', xp: 800, tasks: 8 },
    { name: 'Fri', xp: 500, tasks: 5 },
    { name: 'Sat', xp: 900, tasks: 9 },
    { name: 'Sun', xp: 400, tasks: 4 },
];

const categoryData = [
    { name: 'Fitness', value: 400, color: '#FFD700' },
    { name: 'Learning', value: 300, color: '#00A3FF' },
    { name: 'Creativity', value: 300, color: '#FF6B6B' },
    { name: 'Work', value: 200, color: '#6BCB77' },
];

const AnalyticsPage = () => {
    return (
        <div style={{ minHeight: '100vh', paddingBottom: '100px' }}>
            <Navbar />

            <div className="container" style={{ paddingTop: '160px' }}>
                <div style={{ marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Your Progress</h1>
                    <p style={{ opacity: 0.8, fontSize: '1.2rem' }}>Detailed analytics of your Hero's journey.</p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                    gap: '2rem',
                    marginBottom: '2rem'
                }}>
                    {/* XP Progression Chart */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-morphism"
                        style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', height: '400px' }}
                    >
                        <h3 style={{ marginBottom: '1.5rem' }}>XP Progression</h3>
                        <ResponsiveContainer width="100%" height="80%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#FFD700" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#FFD700" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
                                <YAxis stroke="rgba(255,255,255,0.5)" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '12px', color: 'white' }}
                                    itemStyle={{ color: 'var(--primary)' }}
                                />
                                <Area type="monotone" dataKey="xp" stroke="#FFD700" fillOpacity={1} fill="url(#colorXp)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </motion.div>

                    {/* Tasks Completed */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-morphism"
                        style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', height: '400px' }}
                    >
                        <h3 style={{ marginBottom: '1.5rem' }}>Tasks Completed</h3>
                        <ResponsiveContainer width="100%" height="80%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
                                <YAxis stroke="rgba(255,255,255,0.5)" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '12px', color: 'white' }}
                                />
                                <Bar dataKey="tasks" fill="#00A3FF" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </motion.div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {/* Category Distribution */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-morphism"
                        style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', height: '400px' }}
                    >
                        <h3 style={{ marginBottom: '1.5rem' }}>Quest Categories</h3>
                        <ResponsiveContainer width="100%" height="80%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '12px', color: 'white' }}
                                />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </motion.div>

                    {/* Stat Cards */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <motion.div
                            className="glass-morphism"
                            style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}
                        >
                            <h4 style={{ opacity: 0.7, fontSize: '0.9rem' }}>Legendary Level</h4>
                            <p style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--primary)' }}>12</p>
                        </motion.div>
                        <motion.div
                            className="glass-morphism"
                            style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}
                        >
                            <h4 style={{ opacity: 0.7, fontSize: '0.9rem' }}>Global Rank</h4>
                            <p style={{ fontSize: '2.5rem', fontWeight: '800', color: '#00A3FF' }}>#42</p>
                        </motion.div>
                        <motion.div
                            className="glass-morphism"
                            style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}
                        >
                            <h4 style={{ opacity: 0.7, fontSize: '0.9rem' }}>Total XP</h4>
                            <p style={{ fontSize: '2rem', fontWeight: '800' }}>14.2k</p>
                        </motion.div>
                        <motion.div
                            className="glass-morphism"
                            style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}
                        >
                            <h4 style={{ opacity: 0.7, fontSize: '0.9rem' }}>Win Streak</h4>
                            <p style={{ fontSize: '2rem', fontWeight: '800' }}>7 Days</p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;
