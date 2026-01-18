import React from 'react';
import whyTeen3d from '../assets/why-teen-3d.png';
import whyParent3d from '../assets/why-parent-3d.png';

const WhyTariki = () => {
    return (
        <section className="section-padding">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem' }}>Why It Matters</h2>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '4rem',
                    alignItems: 'start'
                }}>

                    {/* Left: For Teenagers */}
                    <div style={{ padding: '2rem', background: 'white', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-md)', textAlign: 'center' }}>
                        <img
                            src={whyTeen3d}
                            alt="Student Reading"
                            style={{
                                width: '100%',
                                maxWidth: '250px',
                                height: 'auto',
                                marginBottom: '1.5rem',
                                mixBlendMode: 'multiply',
                                borderRadius: 'var(--radius-lg)'
                            }}
                        />
                        <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                            <div style={{
                                width: '48px', height: '48px',
                                background: 'var(--color-primary-light)',
                                color: 'var(--color-primary)',
                                borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '24px', height: '24px' }}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                </svg>
                            </div>
                            <h3 style={{ fontSize: '1.75rem', color: 'var(--color-primary)' }}>For Teenagers</h3>
                        </div>
                        <ul style={{ listStyle: 'none', spaceY: '1rem', textAlign: 'left' }}>
                            {['Discover your unique strengths', 'Choose the right university major', 'Build confidence in your future', 'Align passion with career'].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'start', gap: '0.75rem', marginBottom: '1rem' }}>
                                    <span style={{ color: 'var(--color-primary)', fontSize: '1.2rem', lineHeight: 1 }}>✔</span>
                                    <span style={{ fontSize: '1.1rem' }}>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right: For Parents */}
                    <div style={{ padding: '2rem', background: 'white', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-md)', textAlign: 'center' }}>
                        <img
                            src={whyParent3d}
                            alt="Supportive Parent"
                            style={{
                                width: '100%',
                                maxWidth: '250px',
                                height: 'auto',
                                marginBottom: '1.5rem',
                                mixBlendMode: 'multiply',
                                borderRadius: 'var(--radius-lg)'
                            }}
                        />
                        <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                            <div style={{
                                width: '48px', height: '48px',
                                background: 'var(--color-secondary-light)',
                                color: 'var(--color-secondary)',
                                borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '24px', height: '24px' }}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                                </svg>
                            </div>
                            <h3 style={{ fontSize: '1.75rem', color: 'var(--color-secondary)' }}>For Parents</h3>
                        </div>
                        <ul style={{ listStyle: 'none', spaceY: '1rem', textAlign: 'left' }}>
                            {['Peace of mind regarding future', 'Data-driven decision making', 'Save tuition on wrong majors', 'Improved communication'].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'start', gap: '0.75rem', marginBottom: '1rem' }}>
                                    <span style={{ color: 'var(--color-secondary)', fontSize: '1.2rem', lineHeight: 1 }}>✔</span>
                                    <span style={{ fontSize: '1.1rem' }}>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            <style>{`
                @media (max-width: 768px) {
                    .divider-vertical {
                        display: none !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default WhyTariki;
