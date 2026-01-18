import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', target: 'hero' },
        { name: 'How It Works', target: 'how-it-works' },
        { name: 'Benefits', target: 'benefits' },
        { name: 'Features', target: 'features' },
        { name: 'Pricing', target: 'pricing' },
        { name: 'Stories', target: 'testimonials' },
        { name: 'FAQ', target: 'faq' },
    ];

    const scrollToSection = (targetId) => {
        setIsOpen(false);
        const element = document.getElementById(targetId);
        if (element) {
            window.scrollTo({
                top: element.offsetTop - 80, // Adjust for navbar height
                behavior: 'smooth'
            });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 1000,
                transition: 'background 0.3s ease, padding 0.3s ease, box-shadow 0.3s ease',
                background: scrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                borderBottom: scrolled ? '1px solid var(--color-border)' : 'none',
                padding: scrolled ? '1rem 0' : '1.5rem 0',
                boxShadow: scrolled ? 'var(--shadow-sm)' : 'none'
            }}
        >
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {/* Logo */}
                <motion.div
                    onClick={() => scrollToSection('hero')}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        background: 'linear-gradient(to right, #7c3aed, #ec4899)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}
                >
                    Tariki360
                </motion.div>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', gap: '2rem' }}>
                    {navLinks.map((link) => (
                        <motion.button
                            key={link.name}
                            onClick={() => scrollToSection(link.target)}
                            whileHover={{ scale: 1.1, color: '#7c3aed' }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                color: 'var(--color-text-main)',
                                fontSize: '0.95rem',
                                fontWeight: '500',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer'
                            }}
                        >
                            {link.name}
                        </motion.button>
                    ))}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn btn-primary"
                        style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
                        onClick={() => scrollToSection('pricing')}
                    >
                        Get Started
                    </motion.button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ color: 'var(--color-text-main)' }}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.2 }}
                            style={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                width: '100%',
                                background: 'white',
                                borderTop: '1px solid var(--color-border)',
                                borderBottom: '1px solid var(--color-border)',
                                padding: '2rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1.5rem',
                                alignItems: 'center',
                                boxShadow: 'var(--shadow-md)'
                            }}
                        >
                            {navLinks.map((link) => (
                                <button
                                    key={link.name}
                                    onClick={() => scrollToSection(link.target)}
                                    style={{
                                        color: 'var(--color-text-main)',
                                        fontSize: '1.1rem',
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer'
                                    }}
                                >
                                    {link.name}
                                </button>
                            ))}
                            <button
                                className="btn btn-primary"
                                style={{ width: '100%', maxWidth: '200px' }}
                                onClick={() => scrollToSection('pricing')}
                            >
                                Get Started
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Mobile Styles Injection */}
            <style>{`
        .desktop-menu { display: flex; }
        .mobile-toggle { display: none; }
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
        </motion.nav>
    );
};

export default Navbar;

