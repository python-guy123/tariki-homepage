import React from 'react';
import { ScrollReveal, FadeIn } from '../components/ScrollReveal';
import { motion } from 'framer-motion';

const Pricing = () => {
    return (
        <section className="section-padding" style={{ background: 'var(--color-bg)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <ScrollReveal>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Invest in Their Future</h2>
                        <p>Choose the plan that fits your needs. One-time payment, lifetime value.</p>
                    </ScrollReveal>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>

                    {/* Basic Plan */}
                    <FadeIn delay={0.2}>
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="card"
                            style={{
                                border: '1px solid var(--color-border)',
                                padding: '3rem 2rem',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                        >
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Career Mapping</h3>
                            <div style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '2rem', color: 'var(--color-text-main)' }}>
                                $49
                            </div>
                            <ul style={{ listStyle: 'none', spaceY: '1rem', marginBottom: '3rem', flex: 1 }}>
                                {['AI Career Assessment', 'Personalized Report', 'Top 5 Career Matches', 'Subject Recommendations'].map((item, i) => (
                                    <li key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', color: 'var(--color-text-muted)' }}>
                                        <span style={{ color: 'var(--color-primary)' }}>✔</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <button className="btn btn-outline" style={{ width: '100%' }}>Choose Basic</button>
                        </motion.div>
                    </FadeIn>

                    {/* Premium Plan - Highlighted */}
                    <FadeIn delay={0.4}>
                        <motion.div
                            whileHover={{ scale: 1.08 }}
                            className="card active-pricing"
                            style={{
                                border: '2px solid var(--color-secondary)',
                                padding: '3rem 2rem',
                                display: 'flex',
                                flexDirection: 'column',
                                position: 'relative',
                                transform: 'scale(1.05)',
                                boxShadow: 'var(--shadow-xl)'
                            }}
                        >
                            {/* Most Popular Tag */}
                            <div style={{
                                position: 'absolute',
                                top: '-1px',
                                right: '2rem',
                                background: 'var(--color-secondary)',
                                color: 'white',
                                padding: '0.5rem 1rem',
                                borderBottomLeftRadius: 'var(--radius-md)',
                                borderBottomRightRadius: 'var(--radius-md)',
                                fontWeight: '600',
                                fontSize: '0.875rem'
                            }}>
                                MOST POPULAR
                            </div>

                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--color-secondary)' }}>Career Mastery</h3>
                            <div style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '2rem', color: 'var(--color-text-main)' }}>
                                $99
                            </div>
                            <ul style={{ listStyle: 'none', spaceY: '1rem', marginBottom: '3rem', flex: 1 }}>
                                {['Everything in Basic', '1-on-1 Expert Consultation', 'Detailed University Plan', 'Scholarship Guidance', 'Parent Guidebook'].map((item, i) => (
                                    <li key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', color: 'var(--color-text-main)' }}>
                                        <span style={{ color: 'var(--color-secondary)' }}>✔</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <button className="btn btn-premium" style={{ width: '100%' }}>Get Mastery</button>
                        </motion.div>
                    </FadeIn>

                </div>
            </div>
            <style>{`
                @media (max-width: 768px) {
                    .active-pricing {
                        transform: scale(1) !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Pricing;
