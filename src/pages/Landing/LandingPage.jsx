import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Trophy, Zap, BarChart3, Target, Layout, CheckCircle2 } from 'lucide-react';
import Navbar from '../../components/Navbar';
import { motion } from 'framer-motion';

const LandingPage = () => {
    const navigate = useNavigate();

    const features = [
        {
            title: 'Daily Challenges',
            desc: 'New Tasks Every Day',
            icon: <Zap size={32} color="#FFD700" />,
        },
        {
            title: 'Earn Rewards',
            desc: 'Gain Points & Badges',
            icon: <Trophy size={32} color="#FFD700" />,
        },
        {
            title: 'Track Your Progress',
            desc: 'Charts & Stats',
            icon: <BarChart3 size={32} color="#FFD700" />,
        }
    ];

    const aboutCards = [
        { title: 'Mission', desc: 'Make productivity fun and engaging through gamification.', icon: <Target className="mb-4" color="#FFD700" /> },
        { title: 'Features', desc: 'Tasks, rewards, analytics, and global leaderboards.', icon: <Layout className="mb-4" color="#FFD700" /> },
        { title: 'Goal', desc: 'Help users stay consistent and achieve their daily goals.', icon: <CheckCircle2 className="mb-4" color="#FFD700" /> }
    ];

    return (
        <div style={{ minHeight: '100vh', position: 'relative' }}>
            <Navbar />

            {/* Background Clouds */}
            <div className="cloud" style={{ top: '15%', left: '-100px', animationDelay: '0s' }}>☁️</div>
            <div className="cloud" style={{ top: '25%', left: '-100px', animationDelay: '15s', fontSize: '2rem' }}>☁️</div>
            <div className="cloud" style={{ top: '40%', left: '-100px', animationDelay: '30s', fontSize: '1.5rem' }}>☁️</div>

            {/* Hero Section */}
            <section style={{
                paddingTop: '160px',
                paddingBottom: '100px',
                display: 'flex',
                alignItems: 'center',
                background: 'transparent',
                overflow: 'hidden'
            }}>
                <div className="container hero-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 1fr',
                    gap: '4rem',
                    alignItems: 'center'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 style={{ fontSize: '4.5rem', lineHeight: 1.1, marginBottom: '1.5rem', color: 'white' }}>
                            Level Up Your Day with <span style={{ color: 'var(--primary)' }}>Daily Challenges!</span>
                        </h1>
                        <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', opacity: 0.9, maxWidth: '600px' }}>
                            Complete fun tasks, earn rewards, and climb the leaderboard! Start your adventure today and turn your routine into a quest.
                        </p>
                        <div className="hero-buttons" style={{ display: 'flex', gap: '1.5rem' }}>
                            <button onClick={() => navigate('/signup')} className="btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                                Get Started <ArrowRight size={20} />
                            </button>
                            <button onClick={() => navigate('/challenges')} className="btn-secondary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                                Explore
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        style={{ position: 'relative', textAlign: 'center' }}
                    >
                        {/* Floating elements */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            style={{ position: 'absolute', top: '10%', right: '10%', zIndex: 2, fontSize: '3rem' }}
                        >
                            🏆
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            style={{ position: 'absolute', bottom: '20%', left: '0', zIndex: 2, fontSize: '2.5rem' }}
                        >
                            💎
                        </motion.div>
                        <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            style={{ position: 'absolute', top: '50%', left: '-10%', zIndex: 1, opacity: 0.5, fontSize: '2rem' }}
                        >
                            ⭐
                        </motion.div>

                        <img
                            src={`/hero_character.png`}
                            alt="Hero Character"
                            className="floating"
                            style={{ width: '100%', maxWidth: '500px', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.3))', position: 'relative', zIndex: 1 }}
                            onError={(e) => { e.target.src = "https://cdn-icons-png.flaticon.com/512/3667/3667232.png" }}
                        />
                    </motion.div>
                </div>
            </section>

            {/* Feature Cards */}
            <section style={{ padding: '80px 0' }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}>
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ translateY: -10 }}
                                className="glass-morphism"
                                style={{
                                    padding: '3rem 2rem',
                                    borderRadius: 'var(--radius-lg)',
                                    textAlign: 'center',
                                    cursor: 'default'
                                }}
                            >
                                <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                    {f.icon}
                                </div>
                                <h3 style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>{f.title}</h3>
                                <p style={{ opacity: 0.8 }}>{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section style={{ padding: '100px 0', background: 'rgba(0,0,0,0.1)' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>About TaskQuest</h2>
                    <p style={{ maxWidth: '700px', margin: '0 auto 4rem', fontSize: '1.1rem', opacity: 0.9 }}>
                        TaskQuest is more than just a to-do list. It's a journey where every completed task earns you XP, badges, and glory. Join thousands of heroes leveling up their lives.
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem'
                    }}>
                        {aboutCards.map((card, i) => (
                            <div key={i} className="glass-morphism" style={{
                                padding: '2rem',
                                borderRadius: 'var(--radius-md)',
                                textAlign: 'left'
                            }}>
                                {card.icon}
                                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{card.title}</h4>
                                <p style={{ opacity: 0.8, fontSize: '0.95rem' }}>{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={{
                padding: '120px 0',
                position: 'relative',
                textAlign: 'center',
                background: 'linear-gradient(to bottom, transparent, rgba(0, 163, 255, 0.4))'
            }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass-morphism"
                        style={{
                            padding: '5rem 2rem',
                            borderRadius: 'var(--radius-lg)',
                            maxWidth: '900px',
                            margin: '0 auto'
                        }}
                    >
                        <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Join the Adventure!</h2>
                        <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', opacity: 0.9 }}>
                            Start your journey to the top today and conquer your daily challenges.
                        </p>
                        <button onClick={() => navigate('/signup')} className="btn-primary" style={{ padding: '1.25rem 3rem', fontSize: '1.2rem' }}>
                            Sign Up Now
                        </button>
                    </motion.div>
                </div>

                {/* Simple Mountain Background Decoration */}
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '20%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    clipPath: 'polygon(0 100%, 15% 70%, 30% 100%, 45% 60%, 60% 100%, 75% 75%, 90% 100%, 100% 100%, 100% 0, 0 0)',
                    zIndex: -1,
                    opacity: 0.3
                }}></div>
            </section>
        </div>
    );
};

export default LandingPage;
