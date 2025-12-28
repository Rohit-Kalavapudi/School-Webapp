import React from 'react';
import { useMachine } from '@xstate/react';
import { homeMachine } from './machine';
import './Home.css';
import heroImg from '../../assets/hero.png';
import studentsImg from '../../assets/students.png';

export const Home: React.FC = () => {
    const [state, send] = useMachine(homeMachine);

    if (state.matches('loading')) {
        return (
            <div className="content-section" style={{ textAlign: 'center', padding: '100px' }}>
                <div className="loader">Loading Aurora Experience...</div>
            </div>
        );
    }

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-bg" style={{ backgroundImage: `url(${heroImg})` }}></div>
                <div className="hero-content">
                    <h1>{state.context.schoolName}</h1>
                    <p>Excellence in Progressive & Values-Based Education for a Brighter Future.</p>
                </div>
            </section>

            {/* About Section */}
            <section className="content-section">
                <div className="about-grid">
                    <div className="about-text">
                        <h2>Nurturing Integrity & Life-Ready Skills</h2>
                        <p>
                            At {state.context.schoolName}, we offer a dynamic curriculum that ignites curiosity,
                            fosters creativity, and cultivates critical thinking beyond textbooks.
                        </p>
                        <p style={{ marginTop: '1rem' }}>
                            Our mentorship-driven environment ensures every student thrives in a global learning ecosystem.
                        </p>
                    </div>
                    <div className="about-image">
                        <img src={studentsImg} alt="Collaborative Learning" />
                    </div>
                </div>
            </section>

            {/* Announcements */}
            <section className="content-section" style={{ background: 'var(--bg-white)' }}>
                <h2 style={{ textAlign: 'center' }}>Campus Voice</h2>
                <div className="announcement-list" style={{ maxWidth: '800px', margin: '0 auto' }}>
                    {state.context.announcements.map((msg, i) => (
                        <div key={i} className="card announcement-item">
                            <p>{msg}</p>
                        </div>
                    ))}
                    <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                        <button
                            className="chatbot-btn"
                            style={{ background: 'var(--primary)', color: 'white' }}
                            onClick={() => send({ type: 'REFRESH' })}
                        >
                            {state.matches('loading') ? 'Refreshing...' : 'Load Latest Updates'}
                        </button>
                    </div>
                </div>
            </section>

            {/* LLM Chatbot Section */}
            <section className="content-section">
                <div className="chatbot-widget">
                    <div>
                        <h3>Aurora AI Assistant</h3>
                        <p>Ask our LLM-powered assistant about admissions, curriculum, or school culture.</p>
                    </div>
                    <div className="chatbot-input-group">
                        <input
                            type="text"
                            className="chatbot-input"
                            placeholder="How can I enroll for 2025?"
                            disabled
                        />
                        <button className="chatbot-btn" disabled>Ask Now</button>
                    </div>
                </div>
            </section>
        </div>
    );
};
