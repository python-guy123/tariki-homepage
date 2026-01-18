import React from 'react';
import { motion } from 'framer-motion';
import successCelebration3d from '../assets/success-celebration-3d.png';
import { ScrollReveal, FadeIn } from '../components/ScrollReveal';

const SuccessStats = () => {
    return (
        <section style={{ padding: '4rem 0', background: 'white' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>

                    {/* Left: Text */}
                    <div style={{ textAlign: 'left' }}>
                        <ScrollReveal>
                            <p className="text-script" style={{ fontSize: '1.5rem', color: 'var(--color-secondary)', marginBottom: '0.5rem' }}>
                                Proven Success
                            </p>
                            <h2 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: '800', lineHeight: 1, marginBottom: '1rem' }} className="text-gradient">
                                150,000+
                            </h2>
                            <p style={{ fontSize: '1.25rem', color: 'var(--color-text-main)', marginBottom: '3rem' }}>
                                Students guided towards their perfect career path.
                            </p>
                        </ScrollReveal>

                        <FadeIn delay={0.2}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1.5rem', background: '#F1F5F9', borderRadius: '100px' }}>
                                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', fontWeight: '500' }}>Powered by</span>
                                <div style={{ display: 'flex', gap: '0.5rem', fontWeight: '700', color: 'var(--color-text-main)' }}>
                                    <span>Nabd</span>
                                    <span style={{ color: 'var(--color-text-muted)' }}>&</span>
                                    <span>Clap Smart Learn</span>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Right: Image */}
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "backOut" }}
                            whileHover={{ scale: 1.05, rotate: 2, transition: { duration: 0.3 } }}
                        >
                            <img
                                src={successCelebration3d}
                                alt="Students Celebrating"
                                style={{
                                    width: '100%',
                                    maxWidth: '500px',
                                    height: 'auto',
                                    mixBlendMode: 'multiply'
                                }}
                            />
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default SuccessStats;

