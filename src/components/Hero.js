import { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="hero">
      <div
        className="gradient-orb"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />
      <div className="hero-content">
        <div className="hero-text">
          <span className="greeting">Hello, I'm</span>
          <h1 className="name">
            <span className="gradient-text">YANOM DAVID</span>
          </h1>
          <h2 className="title">AI-Assisted Backend Developer | Business Analyst | Product Builder</h2>
          <p className="description">
            I build practical digital products that solve real business problems, combining
            backend engineering, requirements analysis, role-based workflows, and data integrations.
          </p>
          <div className="hero-metrics" aria-label="Portfolio highlights">
            <div className="hero-metric">
              <strong>13</strong>
              <span>Portfolio Projects</span>
            </div>
            <div className="hero-metric">
              <strong>Backend</strong>
              <span>Role &amp; Workflow Systems</span>
            </div>
            <div className="hero-metric">
              <strong>Data</strong>
              <span>Multi-Source Integrations</span>
            </div>
            <div className="hero-metric">
              <strong>Demo + Repo</strong>
              <span>Working Evidence</span>
            </div>
          </div>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View Work
            </button>
            <button className="btn-secondary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Get In Touch
            </button>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  );
};

export default Hero;