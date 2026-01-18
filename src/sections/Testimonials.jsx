import React from 'react';
import { Star, Quote } from 'lucide-react';
import { ScrollReveal, FadeIn } from '../components/ScrollReveal';
import { motion } from 'framer-motion';

const testimonials = [
    {
        text: "I was confused about whether to choose Science or Commerce stream. After taking the Tariki360 assessment, everything became clear. The report showed my strengths in analytical thinking and problem-solving, which matched perfectly with engineering careers.",
        author: "Ahmed K., 16, Dubai",
        role: "Student",
        rating: 5
    },
    {
        text: "As a parent, I wanted to support my daughter's choices but didn't know how. The Career Mastery package was incredibly helpful. The counselling session helped us create a vision board together, and now she has clear goals. Worth every dirham!",
        author: "Fatima M., Parent, Abu Dhabi",
        role: "Parent",
        rating: 5
    },
    {
        text: "The Arabic version made it so much easier for me to understand the questions and express myself accurately. My results highlighted competencies I didn't even know I had! The video format was engaging, and I've shared it with my whole family.",
        author: "Layla S., 15, Sharjah",
        role: "Student",
        rating: 5
    },
    {
        text: "After doing the assessment, I discovered my strength in creative problem-solving and communication. I changed from Science to Arts stream and I've never been happier. The subject recommendations were spot-on!",
        author: "Mohammed R., 17, Dubai",
        role: "Student",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section className="section-padding" style={{ background: 'var(--color-surface)' }}>
            <div className="container">
                <ScrollReveal>
                    <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>
                        Real Stories, <span className="gradient-text">Real Success</span>
                    </h2>
                </ScrollReveal>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {testimonials.map((item, index) => (
                        <FadeIn key={index} delay={index * 0.1}>
                            <motion.div
                                whileHover={{ y: -5 }}
                                className="glass-card"
                                style={{ padding: '2rem' }}
                            >
                                <div style={{ marginBottom: '1rem' }}>
                                    {[...Array(item.rating)].map((_, i) => (
                                        <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" style={{ marginRight: '4px' }} />
                                    ))}
                                </div>
                                <Quote size={32} color="var(--color-primary)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
                                <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: '1.6', color: 'var(--color-text-muted)' }}>
                                    "{item.text}"
                                </p>
                                <div>
                                    <div style={{ fontWeight: 'bold' }}>{item.author}</div>
                                    {item.role && <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{item.role}</div>}
                                </div>
                            </motion.div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

