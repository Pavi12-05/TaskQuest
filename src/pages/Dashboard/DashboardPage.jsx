import React from 'react';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { Trophy, Star, Zap, Sword, Shield, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
    const { user } = useAuth();

    const stats = [
        { label: 'Current Level', value: user?.level || 1, icon: <Star color="#FFD700" /> },
        { label: 'Total XP', value: user?.xp || 0, icon: <Zap color="#FFD700" /> },
        { label: 'Quests Done', value: 12, icon: <Sword color="#FFD700" /> },
        { label: 'Achievements', value: 5, icon: <Award color="#FFD700" /> }
    ];

    return (
        <div style={{ minHeight: '100vh', paddingBottom: '100px' }}>
            <Navbar />

            <div className="container" style={{ paddingTop: '160px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
                    <div>
                        <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>Welcome, {user?.name || 'Hero'}!</h1>
                        <p style={{ opacity: 0.8, fontSize: '1.2rem' }}>Your daily quest awaits. Ready for adventure?</p>
                    </div>
                    <div className="glass-morphism" style={{ padding: '0.5rem 1.5rem', borderRadius: '40px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Star size={20} color="black" />
                        </div>
                        <span style={{ fontWeight: '700' }}>Level {user?.level || 1}</span>
                    </div>
                </div>

                {/* Stats Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '2rem',
                    marginBottom: '4rem'
                }}>
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-morphism"
                            style={{
                                padding: '2rem',
                                borderRadius: 'var(--radius-lg)',
                                textAlign: 'center'
                            }}
                        >
                            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                                {stat.icon}
                            </div>
                            <h4 style={{ opacity: 0.7, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</h4>
                            <p style={{ fontSize: '2rem', fontWeight: '800' }}>{stat.value}</p>
                        </motion.div>
                    ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem' }}>
                    {/* Active Quests */}
                    <div>
                        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <Shield color="var(--primary)" /> Active Quests
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[1, 2, 3].map((q) => (
                                <div key={q} className="glass-morphism" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <h4 style={{ fontSize: '1.1rem' }}>Legendary Workout session</h4>
                                        <p style={{ fontSize: '0.85rem', opacity: 0.6 }}>Duration: 45 minutes • Reward: 200 XP</p>
                                    </div>
                                    <Link to="/challenges" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Resume</Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Leaderboard Sneak Peek */}
                    <div>
                        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <Trophy color="var(--primary)" /> Top Heroes
                        </h2>
                        <div className="glass-morphism" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
                            {[
                                { name: 'DragonSlayer', xp: '14,200', rank: 1 },
                                { name: 'PhoenixRising', xp: '12,800', rank: 2 },
                                { name: 'KnightTemplar', xp: '11,500', rank: 3 },
                            ].map((h) => (
                                <div key={h.rank} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '1rem 0',
                                    borderBottom: h.rank < 3 ? '1px solid rgba(255,255,255,0.1)' : 'none'
                                }}>
                                    <div style={{
                                        width: '32px',
                                        height: '32px',
                                        background: h.rank === 1 ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: h.rank === 1 ? 'black' : 'white',
                                        fontWeight: '800'
                                    }}>
                                        {h.rank}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <h5 style={{ fontSize: '1rem' }}>{h.name}</h5>
                                        <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>{h.xp} XP</p>
                                    </div>
                                </div>
                            ))}
                            <Link to="/leaderboard" style={{ display: 'block', textAlign: 'center', marginTop: '1rem', color: 'var(--primary)', fontWeight: '600', fontSize: '0.9rem' }}>
                                View Full Leaderboard
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
