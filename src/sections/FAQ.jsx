import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '../components/ScrollReveal';

const faqData = [
    { q: "What age group is this assessment suitable for?", a: "Tariki360 is designed for teenagers aged 15 and above, particularly those facing subject selection and stream choices in high school. This is the critical age when career planning decisions have the most impact." },
    { q: "How long does the assessment take?", a: "The comprehensive assessment typically takes 45-60 minutes to complete. You can save your progress and return to complete it later if needed." },
    { q: "Is the assessment available in Arabic?", a: "Yes! The entire assessment, report, and video results are available in both English and Arabic. You can choose your preferred language at the start." },
    { q: "How accurate are the results?", a: "Our assessment is based on proven psychological frameworks and has been validated through 150,000+ administrations worldwide. However, results should be viewed as guidance to support decision-making, not absolute predictions." },
    { q: "Can I retake the assessment?", a: "We recommend waiting at least 6 months before retaking the assessment, as your responses and results may be influenced by memory of previous questions." },
    { q: "What's the difference between Career Mapping and Career Mastery?", a: "Career Mapping includes the assessment and comprehensive report. Career Mastery adds a one-on-one counselling session where an expert helps you interpret results, create a vision board, and develop an action plan. Parents are welcome to join the counselling session." },
    { q: "How do I access my results?", a: "Results are available immediately after completing the assessment. You can watch an engaging video presentation of your results and download a detailed PDF report. Both formats are accessible from your account dashboard." },
    { q: "What is the difference between core competencies and evolving competencies?", a: "Core competencies are natural strengths you already possess and can leverage immediately. Evolving competencies are skills you have the potential to develop with focused effort and practice." },
    { q: "Do you provide refunds?", a: "Yes, we offer a 7-day money-back guarantee if you're not satisfied with the assessment or services provided." },
    { q: "Can parents attend the counselling session?", a: "Absolutely! We encourage parents to participate in the Career Mastery counselling session. Family involvement strengthens the goal-setting process." }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="section-padding" style={{ background: 'var(--color-surface)' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <ScrollReveal>
                    <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>
                        Your Questions <span className="gradient-text">Answered</span>
                    </h2>
                </ScrollReveal>

                <div className="faq-list">
                    {faqData.map((item, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            key={index}
                            style={{ marginBottom: '1rem', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-md)', background: 'var(--glass-bg)', overflow: 'hidden' }}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                style={{
                                    width: '100%', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                    color: 'var(--color-text-main)', fontWeight: 'bold', fontSize: '1.1rem', textAlign: 'left',
                                    background: 'none', border: 'none', cursor: 'pointer'
                                }}
                            >
                                {item.q}
                                <motion.div
                                    animate={{ rotate: activeIndex === index ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ChevronDown size={20} />
                                </motion.div>
                            </button>

                            <AnimatePresence initial={false}>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                        style={{ overflow: 'hidden' }}
                                    >
                                        <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                                            {item.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;

