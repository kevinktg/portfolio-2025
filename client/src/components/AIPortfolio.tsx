import React, { useState } from 'react';
import './AIPortfolio.css';

// AI Expertise Sections
const AISections = {
  promptEngineering: {
    title: "Level 9000 Prompt Engineering",
    description: "Proprietary prompt systems refined with custom AI, achieving McKinsey/EY/Deloitte-level research quality",
    features: [
      "Custom AI refinement pipeline",
      "Enterprise-grade research prompts",
      "PhD Data Engineer validated",
      "Proprietary Level 9000 system"
    ],
    icon: "🧠"
  },
  contextManagement: {
    title: "Context Management Mastery",
    description: "Solved the memory context problem with proprietary LLM solutions",
    features: [
      "Multi-month sustained conversations",
      "Proprietary LLM memory systems",
      "Custom system prompts",
      "Advanced context orchestration"
    ],
    icon: "🔗"
  },
  teamLLMs: {
    title: "Team of LLMs Orchestration",
    description: "Strategic multi-model AI systems optimized for complex workflows",
    features: [
      "Multi-model orchestration",
      "Specialized AI workflows",
      "Proprietary AI systems",
      "Competitive advantage solutions"
    ],
    icon: "🤖"
  },
  aiDevelopment: {
    title: "AI-First Development",
    description: "Pioneering AI-assisted development since late 2023",
    features: [
      "Original 'Vibe Coder'",
      "AI coding systems architect",
      "Context-aware development",
      "Rapid prototyping expert"
    ],
    icon: "⚡"
  }
};

interface AIPortfolioProps {
  onBack?: () => void;
}

function AIPortfolio({ onBack }: AIPortfolioProps) {
  const [activeSection, setActiveSection] = useState('promptEngineering');

  return (
    <div className="ai-portfolio">
      {/* Hero Section */}
      <header className="portfolio-hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="gradient-text">AI Development Architect</span>
            <br />
            <span className="subtitle">Prompt Engineer • Context Architect • AI Developer</span>
          </h1>
          <p className="hero-description">
            Pioneering AI-assisted development since 2023. Building proprietary systems that solve 
            enterprise-level challenges with McKinsey-grade research and PhD-validated solutions.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">View Projects</button>
            <button className="btn-secondary">Contact Me</button>
            {onBack && <button className="btn-back" onClick={onBack}>← Back to App</button>}
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="portfolio-nav">
        {Object.entries(AISections).map(([key, section]) => (
          <button
            key={key}
            className={`nav-tab ${activeSection === key ? 'active' : ''}`}
            onClick={() => setActiveSection(key)}
          >
            <span className="nav-icon">{section.icon}</span>
            {section.title}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="portfolio-main">
        <section className="expertise-section">
          <div className="section-header">
            <h2>{AISections[activeSection as keyof typeof AISections].title}</h2>
            <p>{AISections[activeSection as keyof typeof AISections].description}</p>
          </div>
          
          <div className="features-grid">
            {AISections[activeSection as keyof typeof AISections].features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">⚡</div>
                <h3>{feature}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* AI Journey Timeline */}
        <section className="timeline-section">
          <h2>AI Development Journey</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-date">Late 2023</div>
              <div className="timeline-content">
                <h3>AI Coding Pioneer</h3>
                <p>Started AI-assisted development, building systems to shortcut complex processes</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2024</div>
              <div className="timeline-content">
                <h3>Context Management Breakthrough</h3>
                <p>Solved memory context problems with proprietary LLM solutions</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">Present</div>
              <div className="timeline-content">
                <h3>Enterprise AI Solutions</h3>
                <p>McKinsey-level research quality with PhD-validated systems</p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Grid */}
        <section className="skills-section">
          <h2>AI Expertise Areas</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>Prompt Engineering</h3>
              <p>Level 9000 proprietary system</p>
            </div>
            <div className="skill-card">
              <h3>Context Management</h3>
              <p>Multi-month conversation memory</p>
            </div>
            <div className="skill-card">
              <h3>LLM Orchestration</h3>
              <p>Team of AI models</p>
            </div>
            <div className="skill-card">
              <h3>AI Development</h3>
              <p>Vibe Coder pioneer</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="portfolio-footer">
        <div className="footer-content">
          <p>© 2024 AI Development Architect Portfolio</p>
          <div className="social-links">
            <a href="#" className="social-link">GitHub</a>
            <a href="#" className="social-link">LinkedIn</a>
            <a href="#" className="social-link">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AIPortfolio;
