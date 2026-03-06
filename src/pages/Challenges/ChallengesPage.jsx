import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import { motion } from 'framer-motion';
import { Sword, CheckCircle2, Star, Zap, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';

const ChallengesPage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [completedTasks, setCompletedTasks] = useState([]);

    const challenges = [
        { id: 1, title: "Morning Stretch", xp: 50, icon: <Zap color="#FFD700" />, desc: "Do a 5-minute stretching routine." },
        { id: 2, title: "Knowledge Seeker", xp: 100, icon: <Sword color="#FFD700" />, desc: "Read 10 pages of a book." },
        { id: 3, title: "Hydration Hero", xp: 30, icon: <Star color="#FFD700" />, desc: "Drink 2 liters of water today." },
        { id: 4, title: "Swift Runner", xp: 150, icon: <Trophy color="#FFD700" />, desc: "Go for a 20-minute run." },
        { id: 5, title: "Deep Focus", xp: 80, icon: <Zap color="#FFD700" />, desc: "30 minutes of deep work without distractions." },
        { id: 6, title: "Creative Spark", xp: 120, icon: <Sword color="#FFD700" />, desc: "Sketch something for 15 minutes." }
    ];

    const handleTaskClick = (task) => {
        if (!user) {
            toast.error("You must join the quest first!");
            navigate('/signup');
            return;
        }

        if (completedTasks.includes(task.id)) {
            toast("Task already conquered!", { icon: '🛡️' });
            return;
        }

        setCompletedTasks([...completedTasks, task.id]);
        toast.success(`Challenge Completed: ${task.title}! +${task.xp} XP`);

        // Simulate badge unlock
        if (completedTasks.length === 2) {
            setTimeout(() => {
                toast.success("Badge Unlocked: Bronze Hero!", {
                    icon: '🥉',
                    duration: 4000
                });
            }, 1000);
        }
    };

    return (
        <div style={{ minHeight: '100vh', paddingBottom: '100px' }}>
            <Navbar />

            <div className="container" style={{ paddingTop: '160px' }}>
                <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Daily Challenges</h1>
                    <p style={{ opacity: 0.8, fontSize: '1.2rem' }}>Complete tasks to earn XP and unlock legendary badges.</p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '2rem'
                }}>
                    {challenges.map((task) => (
                        <motion.div
                            key={task.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleTaskClick(task)}
                            className="glass-morphism"
                            style={{
                                padding: '2rem',
                                borderRadius: 'var(--radius-lg)',
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1rem',
                                position: 'relative',
                                overflow: 'hidden',
                                opacity: completedTasks.includes(task.id) ? 0.7 : 1,
                                border: completedTasks.includes(task.id) ? '2px solid var(--primary)' : '1px solid var(--glass-border)'
                            }}
                        >
                            {completedTasks.includes(task.id) && (
                                <div style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    right: '1rem',
                                    color: 'var(--primary)'
                                }}>
                                    <CheckCircle2 size={24} />
                                </div>
                            )}

                            <div style={{
                                background: 'rgba(255,255,255,0.1)',
                                width: '50px',
                                height: '50px',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {task.icon}
                            </div>

                            <div>
                                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{task.title}</h3>
                                <p style={{ opacity: 0.8, fontSize: '0.95rem' }}>{task.desc}</p>
                            </div>

                            <div style={{
                                marginTop: 'auto',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingTop: '1rem',
                                borderTop: '1px solid rgba(255,255,255,0.1)'
                            }}>
                                <span style={{
                                    background: 'var(--primary)',
                                    color: 'black',
                                    padding: '4px 12px',
                                    borderRadius: '20px',
                                    fontSize: '0.85rem',
                                    fontWeight: '700'
                                }}>
                                    {task.xp} XP
                                </span>
                                <span style={{ fontSize: '0.85rem', fontWeight: '500', opacity: 0.7 }}>
                                    {completedTasks.includes(task.id) ? 'Conquered' : 'In Progress'}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ChallengesPage;
