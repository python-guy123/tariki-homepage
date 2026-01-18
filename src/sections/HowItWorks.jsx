import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn, ScrollReveal } from '../components/ScrollReveal';

const steps = [
    {
        id: 1,
        title: "Assessment",
        description: "Take our engaging AI-powered assessment to discover your unique strengths.",
        color: "var(--color-primary)",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '32px', height: '32px', color: 'white' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
        )
    },
    {
        id: 2,
        title: "Competencies",
        description: "We analyze your 8 core competencies to find your perfect career match.",
        color: "var(--color-secondary)",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '32px', height: '32px', color: 'white' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
        )
    },
    {
        id: 3,
        title: "Report",
        description: "Get a comprehensive 30+ page report detailing your future path.",
        color: "var(--color-accent-purple)",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '32px', height: '32px', color: 'white' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
        )
    },
    {
        id: 4,
        title: "Plan",
        description: "Actionable steps to guide subject choices and university applications.",
        color: "var(--color-accent-blue)",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '32px', height: '32px', color: 'white' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    }
];

const HowItWorks = () => {
    return (
        <section className="section-padding" style={{ background: 'white' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <ScrollReveal>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>How It Works</h2>
                        <p style={{ maxWidth: '600px', margin: '0 auto' }}>Four simple steps to discover your future potential and start your journey.</p>
                    </ScrollReveal>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {steps.map((step, index) => (
                        <FadeIn key={step.id} delay={index * 0.15}>
                            <motion.div
                                whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                                className="card"
                                style={{
                                    position: 'relative',
                                    overflow: 'hidden',
                                    textAlign: 'center',
                                    padding: '3rem 2rem',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    zIndex: 1,
                                    transition: 'box-shadow 0.3s ease'
                                }}
                            >
                                {/* Watermark Number */}
                                <div style={{
                                    position: 'absolute',
                                    top: '-20px',
                                    right: '-20px',
                                    fontSize: '8rem',
                                    fontWeight: '800',
                                    color: 'rgba(0,0,0,0.03)',
                                    zIndex: -1,
                                    lineHeight: 1
                                }}>
                                    {step.id}
                                </div>

                                {/* Icon Circle */}
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '50%',
                                    background: step.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.5rem',
                                    boxShadow: `0 10px 20px ${step.color}40`
                                }}>
                                    {step.icon}
                                </div>

                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{step.title}</h3>
                                <p style={{ fontSize: '1rem', lineHeight: '1.6' }}>{step.description}</p>
                            </motion.div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;

