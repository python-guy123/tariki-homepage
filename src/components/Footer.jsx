import React from 'react';
import { Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ background: '#f1f5f9', padding: '4rem 0', borderTop: '1px solid var(--color-border)' }}>
            <div className="container">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '3rem', marginBottom: '3rem' }}>

                    <div style={{ maxWidth: '300px' }}>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem', background: 'linear-gradient(to right, #7c3aed, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                            Tariki360
                        </h2>
                        <p style={{ color: 'var(--color-text-muted)' }}>
                            Empowering teenagers to discover their true potential and plan their future with confidence.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ color: 'var(--color-text-main)', marginBottom: '1.5rem' }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <li><a href="#" style={{ color: 'inherit' }}>Home</a></li>
                            <li><a href="#" style={{ color: 'inherit' }}>How It Works</a></li>
                            <li><a href="#" style={{ color: 'inherit' }}>Pricing</a></li>
                            <li><a href="#" style={{ color: 'inherit' }}>About Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ color: 'var(--color-text-main)', marginBottom: '1.5rem' }}>Socials</h4>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="#" style={{ color: 'var(--color-text-muted)' }}><Instagram size={20} /></a>
                            <a href="#" style={{ color: 'var(--color-text-muted)' }}><Twitter size={20} /></a>
                            <a href="#" style={{ color: 'var(--color-text-muted)' }}><Linkedin size={20} /></a>
                            <a href="#" style={{ color: 'var(--color-text-muted)' }}><Facebook size={20} /></a>
                        </div>
                    </div>

                </div>

                <div style={{ textAlign: 'center', paddingTop: '2rem', borderTop: '1px solid var(--color-border)', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                    © 2026 Tariki360. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
