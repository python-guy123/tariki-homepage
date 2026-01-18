import React from 'react';
import { Award, Briefcase, Globe, Database } from 'lucide-react';
import { ScrollReveal, FadeIn } from '../components/ScrollReveal';
import { motion } from 'framer-motion';

const Partners = () => {
    return (
        <section className="section-padding" style={{ background: 'var(--color-bg)' }}>
            <div className="container">
                <ScrollReveal>
                    <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>
                        Backed by <span className="gradient-text">Industry Leaders</span>
                    </h2>
                </ScrollReveal>

                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '3rem', marginBottom: '4rem' }}>
                    {/* Nabd */}
                    <FadeIn delay={0.2}>
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="glass-card"
                            style={{ flex: '1', minWidth: '300px', maxWidth: '500px', padding: '2rem', textAlign: 'center' }}
                        >
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--color-text-main)' }}>Nabd Training Company</div>
                            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                                Established leader in professional training and talent development across the UAE, Nabd brings decades of experience in career guidance and educational consulting.
                            </p>
                            <button className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>Visit nabd.ae</button>
                        </motion.div>
                    </FadeIn>

                    {/* Clap Smart Learn */}
                    <FadeIn delay={0.4}>
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="glass-card"
                            style={{ flex: '1', minWidth: '300px', maxWidth: '500px', padding: '2rem', textAlign: 'center' }}
                        >
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--color-text-main)' }}>Clap Smart Learn FZC</div>
                            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                                Global pioneers in career assessment technology with 150,000+ successful assessments delivered to teenagers worldwide. Proven methodology trusted across continents.
                            </p>
                            <button className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>Visit clapcampus.com</button>
                        </motion.div>
                    </FadeIn>
                </div>

                {/* Credentials */}
                <ScrollReveal delay={0.6}>
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <h3 style={{ textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.25rem', color: 'var(--color-secondary)' }}>Our Credentials</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', textAlign: 'center' }}>
                            {[
                                "ISO Certified Assessment Methodology",
                                "Partnerships with leading educational institutions",
                                "Featured in regional education forums",
                                "Trusted by schools across the GCC"
                            ].map((cred, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ scale: 1.05, borderColor: 'var(--color-primary)' }}
                                    style={{ padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '8px', transition: 'border-color 0.3s' }}
                                >
                                    {cred}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
};

export default Partners;

