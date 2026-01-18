import React from 'react';
import { motion } from 'framer-motion';
import heroStudents from '../assets/hero-students.png';
import { FadeIn } from '../components/ScrollReveal';

const Hero = () => {
    return (
        <section className="section-padding" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
            {/* Background Elements */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="blob"
                style={{
                    position: 'absolute',
                    background: 'radial-gradient(circle, var(--color-primary-light) 0%, rgba(255,255,255,0) 70%)',
                    top: '-10%',
                    left: '-5%',
                    width: '500px',
                    height: '500px',
                    filter: 'blur(60px)',
                    zIndex: 0
                }}
            />
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                }}
                className="blob"
                style={{
                    position: 'absolute',
                    background: 'radial-gradient(circle, var(--color-secondary-light) 0%, rgba(255,255,255,0) 70%)',
                    bottom: '-10%',
                    right: '-5%',
                    width: '600px',
                    height: '600px',
                    filter: 'blur(60px)',
                    zIndex: 0
                }}
            />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>

                    {/* Left: Text Content */}
                    <div style={{ textAlign: 'left', zIndex: 10 }}>
                        <div className="content-wrapper">
                            <FadeIn delay={0.2}>
                                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', lineHeight: '1.1' }}>
                                    AI Career Mapping for <br />
                                    <span className="text-script" style={{ color: 'var(--color-secondary)', fontSize: '1.2em' }}>Teenagers</span> & Parent's Peace of Mind
                                </h1>
                            </FadeIn>

                            <FadeIn delay={0.4}>
                                <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '500px' }}>
                                    A data-driven path to success. Empower your teen with our AI career assessment available in English and Arabic.
                                </p>
                            </FadeIn>

                            <FadeIn delay={0.6}>
                                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="btn btn-primary"
                                    >
                                        Start Career Mapping
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(0,0,0,0.05)' }}
                                        whileTap={{ scale: 0.95 }}
                                        className="btn btn-secondary"
                                    >
                                        Watch Demo
                                    </motion.button>
                                </div>
                            </FadeIn>

                            <FadeIn delay={0.8}>
                                <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                                    <div style={{ display: 'flex' }}>
                                        {[1, 2, 3, 4, 5].map(i => (
                                            <span key={i} style={{ color: '#FBBF24' }}>★</span>
                                        ))}
                                    </div>
                                    <span>Trusted by 10,000+ Families</span>
                                </div>
                            </FadeIn>
                        </div>
                    </div>

                    {/* Right: Image & Floating Elements */}
                    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            style={{ position: 'relative', zIndex: 5 }}
                        >
                            <motion.img
                                animate={{ y: [-10, 10, -10] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                src={heroStudents}
                                alt="Happy teenagers running"
                                style={{
                                    width: '100%',
                                    maxWidth: '600px',
                                    height: 'auto',
                                    filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.1))',
                                    mixBlendMode: 'multiply'
                                }}
                            />
                        </motion.div>

                        {/* Floating Match Score Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0, y: [0, -15, 0] }}
                            transition={{
                                opacity: { delay: 1, duration: 0.8 },
                                x: { delay: 1, duration: 0.8 },
                                y: { delay: 1.2, duration: 5, repeat: Infinity, ease: "easeInOut" }
                            }}
                            className="glass-card"
                            style={{
                                position: 'absolute',
                                top: '10%',
                                left: '-10%',
                                padding: '1rem',
                                zIndex: 6,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem'
                            }}
                        >
                            <div style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '50%',
                                background: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '3px solid var(--color-primary)',
                                fontWeight: '700',
                                color: 'var(--color-primary)'
                            }}>
                                98%
                            </div>
                            <div>
                                <h4 style={{ margin: 0, fontSize: '1rem' }}>Match Score</h4>
                                <p style={{ margin: 0, fontSize: '0.8rem' }}>High Aptitude</p>
                            </div>
                        </motion.div>

                        {/* Floating Decoration */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0, y: [0, 15, 0] }}
                            transition={{
                                opacity: { delay: 1.2, duration: 0.8 },
                                x: { delay: 1.2, duration: 0.8 },
                                y: { delay: 1.5, duration: 7, repeat: Infinity, ease: "easeInOut" }
                            }}
                            className="glass-card"
                            style={{
                                position: 'absolute',
                                bottom: '10%',
                                right: '-5%',
                                padding: '0.75rem 1.5rem',
                                zIndex: 6,
                                borderRadius: 'var(--radius-full)'
                            }}
                        >
                            <span style={{ color: 'var(--color-secondary)', fontWeight: 'bold' }}>Future Ready 🚀</span>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

