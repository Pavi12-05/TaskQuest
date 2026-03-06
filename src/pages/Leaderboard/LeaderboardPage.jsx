import React from 'react';
import Navbar from '../../components/Navbar';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star, Sword, Shield } from 'lucide-react';

const LeaderboardPage = () => {
    const leaders = [
        { rank: 1, name: 'DragonSlayer', xp: '15,400', level: 24, badge: 'Grandmaster' },
        { rank: 2, name: 'PhoenixRising', xp: '14,200', level: 22, badge: 'Master' },
        { rank: 3, name: 'KnightTemplar', xp: '12,800', level: 20, badge: 'Elite' },
        { rank: 4, name: 'ShadowWalker', xp: '11,500', level: 18, badge: 'Elite' },
        { rank: 5, name: 'MysticMage', xp: '10,200', level: 16, badge: 'Veteran' },
        { rank: 6, name: 'IronClad', xp: '9,800', level: 15, badge: 'Veteran' },
        { rank: 7, name: 'SwiftBlade', xp: '8,400', level: 13, badge: 'Warrior' },
        { rank: 8, name: 'LunarOracle', xp: '7,600', level: 12, badge: 'Warrior' },
    ];

    const getRankIcon = (rank) => {
        switch (rank) {
            case 1: return <Trophy color="#FFD700" size={24} />;
            case 2: return <Medal color="#C0C0C0" size={24} />;
            case 3: return <Medal color="#CD7F32" size={24} />;
            default: return <span style={{ fontWeight: '800', opacity: 0.5 }}>{rank}</span>;
        }
    };

    return (
        <div style={{ minHeight: '100vh', paddingBottom: '100px' }}>
            <Navbar />

            <div className="container" style={{ paddingTop: '160px' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Global Leaderboard</h1>
                    <p style={{ opacity: 0.8, fontSize: '1.2rem' }}>The hall of fame for the realm's greatest heroes.</p>
                </div>

                <div className="glass-morphism" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                    {/* Header */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '80px 1fr 150px 100px 150px',
                        padding: '1.5rem 2rem',
                        background: 'rgba(255,255,255,0.05)',
                        fontWeight: '700',
                        borderBottom: '1px solid var(--glass-border)',
                        opacity: 0.7,
                        textTransform: 'uppercase',
                        fontSize: '0.9rem',
                        letterSpacing: '1px'
                    }}>
                        <span>Rank</span>
                        <span>Hero</span>
                        <span>Badge</span>
                        <span>Level</span>
                        <span style={{ textAlign: 'right' }}>Total XP</span>
                    </div>

                    {/* List */}
                    <div>
                        {leaders.map((hero, i) => (
                            <motion.div
                                key={hero.rank}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: '80px 1fr 150px 100px 150px',
                                    padding: '1.5rem 2rem',
                                    alignItems: 'center',
                                    borderBottom: i === leaders.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.05)',
                                    background: hero.rank <= 3 ? 'rgba(255,215,0,0.03)' : 'transparent'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'center' }}>
                                    {getRankIcon(hero.rank)}
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        background: 'rgba(255,255,255,0.1)',
                                        borderRadius: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <Star size={20} color={hero.rank === 1 ? 'var(--primary)' : 'white'} />
                                    </div>
                                    <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>{hero.name}</span>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Shield size={16} color="var(--primary)" opacity={0.7} />
                                    <span style={{ fontSize: '0.95rem', opacity: 0.9 }}>{hero.badge}</span>
                                </div>

                                <div style={{ fontSize: '1rem', fontWeight: '600' }}>
                                    Lvl {hero.level}
                                </div>

                                <div style={{ textAlign: 'right', fontWeight: '800', color: 'var(--primary)', fontSize: '1.1rem' }}>
                                    {hero.xp}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Global Stats Footer */}
                <div style={{
                    marginTop: '3rem',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '2rem'
                }}>
                    <div className="glass-morphism" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                        <h4 style={{ opacity: 0.6, fontSize: '0.85rem' }}>Total Active Heroes</h4>
                        <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>12,842</p>
                    </div>
                    <div className="glass-morphism" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                        <h4 style={{ opacity: 0.6, fontSize: '0.85rem' }}>Quests Completed Today</h4>
                        <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>45,219</p>
                    </div>
                    <div className="glass-morphism" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                        <h4 style={{ opacity: 0.6, fontSize: '0.85rem' }}>Total XP Earned</h4>
                        <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>8.5M</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LeaderboardPage;
