import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Shield, Award, Settings, Camera, LogOut, Star } from 'lucide-react';
import toast from 'react-hot-toast';

const ProfilePage = () => {
    const { user, logout } = useAuth();
    const [isEditing, setIsEditing] = useState(false);

    const achievements = [
        { title: 'Early Bird', icon: '🌅', color: '#FFD700', desc: 'Completed 5 tasks before 8 AM' },
        { title: 'Consistency King', icon: '👑', color: '#00A3FF', desc: '7-day quest streak' },
        { title: 'Hydration Hero', icon: '💧', color: '#6BCB77', desc: 'Drank 2L water for 3 days' },
        { title: 'Scholar', icon: '📚', color: '#FF6B6B', desc: 'Read 100 pages total' }
    ];

    const handleSave = () => {
        setIsEditing(false);
        toast.success('Profile updated, Hero!');
    };

    return (
        <div style={{ minHeight: '100vh', paddingBottom: '100px' }}>
            <Navbar />

            <div className="container" style={{ paddingTop: '160px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 400px) 1fr', gap: '3rem' }}>

                    {/* Left Column - User Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-morphism"
                        style={{ padding: '3rem 2rem', borderRadius: 'var(--radius-lg)', height: 'fit-content', textAlign: 'center' }}
                    >
                        <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 2rem' }}>
                            <div style={{
                                width: '100%',
                                height: '100%',
                                borderRadius: '50%',
                                background: 'var(--primary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 0 30px rgba(255, 215, 0, 0.3)',
                                border: '4px solid rgba(255,255,255,0.2)'
                            }}>
                                <User size={60} color="black" />
                            </div>
                            <button style={{
                                position: 'absolute',
                                bottom: '0',
                                right: '0',
                                background: 'white',
                                width: '36px',
                                height: '36px',
                                borderRadius: '50%',
                                border: 'none',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                            }}>
                                <Camera size={18} color="black" />
                            </button>
                        </div>

                        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{user?.name || 'Hero'}</h2>
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: 'rgba(255,255,255,0.1)',
                            padding: '0.4rem 1rem',
                            borderRadius: '20px',
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            marginBottom: '2rem'
                        }}>
                            <Shield size={14} color="var(--primary)" /> Legendary Level {user?.level || 1}
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', opacity: 0.8 }}>
                                <Mail size={18} /> <span>{user?.email}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', opacity: 0.8 }}>
                                <Star size={18} /> <span>Member since March 2026</span>
                            </div>
                        </div>

                        <hr style={{ margin: '2rem 0', border: 'none', height: '1px', background: 'rgba(255,255,255,0.1)' }} />

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="btn-secondary"
                                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                            >
                                <Settings size={18} /> {isEditing ? 'Cancel Edit' : 'Profile Settings'}
                            </button>
                            <button
                                onClick={logout}
                                className="btn-secondary"
                                style={{ width: '100%', color: '#FF6B6B', borderColor: 'rgba(255,107,107,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                            >
                                <LogOut size={18} /> Logout
                            </button>
                        </div>
                    </motion.div>

                    {/* Right Column - Achievements & Settings */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
                    >
                        {isEditing ? (
                            <div className="glass-morphism" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)' }}>
                                <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Hero Settings</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', opacity: 0.7, fontSize: '0.9rem' }}>Hero Name</label>
                                        <input
                                            type="text"
                                            defaultValue={user?.name}
                                            style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-md)', color: 'white' }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', opacity: 0.7, fontSize: '0.9rem' }}>Email Notification</label>
                                        <select style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-md)', color: 'white' }}>
                                            <option>Daily Digest</option>
                                            <option>Weekly Report</option>
                                            <option>Off</option>
                                        </select>
                                    </div>
                                    <button onClick={handleSave} className="btn-primary" style={{ width: 'fit-content', marginTop: '1rem' }}>Save Changes</button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="glass-morphism" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <Award size={24} color="var(--primary)" /> Legendary Achievements
                                    </h3>
                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                                        gap: '1.5rem'
                                    }}>
                                        {achievements.map((a, i) => (
                                            <div key={i} className="glass-morphism" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.05)' }}>
                                                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{a.icon}</div>
                                                <h4 style={{ fontWeight: '700', marginBottom: '0.4rem' }}>{a.title}</h4>
                                                <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>{a.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="glass-morphism" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Biography</h3>
                                    <p style={{ opacity: 0.8, lineHeight: '1.6' }}>
                                        A dedicated warrior on the path of self-improvement. Leveling up day by day,
                                        conquering challenges, and striving for greatness in the realm of productivity.
                                    </p>
                                </div>
                            </>
                        )}
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
