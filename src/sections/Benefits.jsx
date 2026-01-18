import React, { useState } from 'react';
import { Target, BookOpen, Compass, User, Globe, Video, TrendingUp, Clock, Heart, Users, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '../components/ScrollReveal';

const Benefits = () => {
    const [activeTab, setActiveTab] = useState('teenagers');

    const content = {
        teenagers: [
            { icon: <Compass size={24} />, title: 'Clear Direction', text: 'Eliminate confusion about which career path to pursue' },
            { icon: <BookOpen size={24} />, title: 'Subject Selection Made Easy', text: 'Know exactly which subjects align with your strengths' },
            { icon: <Target size={24} />, title: 'Stream Clarity', text: 'Choose between Science, Commerce, Arts, or Technical streams' },
            { icon: <User size={24} />, title: 'Self-Awareness', text: 'Understand your core competencies and areas for growth' },
            { icon: <Globe size={24} />, title: 'Bilingual Support', text: 'Complete the assessment in English or Arabic' },
            { icon: <Video size={24} />, title: 'Engaging Format', text: 'Watch your results as an interactive video or PDF' }
        ],
        parents: [
            { icon: <TrendingUp size={24} />, title: 'Data-Driven Decisions', text: 'Support your child\'s choices with scientific results' },
            { icon: <Clock size={24} />, title: 'Early Planning', text: 'Start career planning at the right age to maximize opportunities' },
            { icon: <Target size={24} />, title: 'Investment in Future', text: 'Make informed decisions about educational investments' },
            { icon: <Heart size={24} />, title: 'Peace of Mind', text: 'Know your teenager is on the right path with expert guidance' },
            { icon: <Users size={24} />, title: 'Vision Alignment', text: 'Work together with your child using their vision board' }
        ]
    };

    return (
        <section className="section-padding" style={{ background: 'var(--color-bg)', overflow: 'hidden' }}>
            <div className="blob blob-primary" style={{ top: 0, right: 0, width: '400px', height: '400px', opacity: 0.3 }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <ScrollReveal>
                    <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '1rem' }}>
                        Transform Uncertainty into <span className="gradient-text">Confidence</span>
                    </h2>
                </ScrollReveal>

                {/* Tabs */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveTab('teenagers')}
                        className={`btn ${activeTab === 'teenagers' ? 'btn-primary' : 'btn-outline'}`}
                        style={{ minWidth: '150px' }}
                    >
                        For Teenagers
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveTab('parents')}
                        className={`btn ${activeTab === 'parents' ? 'btn-primary' : 'btn-outline'}`}
                        style={{ minWidth: '150px' }}
                    >
                        For Parents
                    </motion.button>
                </div>

                {/* Grid */}
                <div style={{ minHeight: '400px' }}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}
                        >
                            {content[activeTab].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="glass-card"
                                    style={{ padding: '1.5rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}
                                >
                                    <div style={{ color: 'var(--color-secondary)', padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{item.title}</h4>
                                        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>{item.text}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>


                {/* Long Term Impact */}
                <div className="glass-card animate-fade-in-up delay-300" style={{ padding: '2rem', border: '1px solid var(--color-primary-glow)' }}>
                    <h3 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.5rem' }}>Long-Term Impact</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
                        {[
                            'Reduce career changes',
                            'Increase academic performance',
                            'Build confidence',
                            'Create a roadmap'
                        ].map((text, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <CheckCircle size={20} color="var(--color-accent)" />
                                <span>{text}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Benefits;
