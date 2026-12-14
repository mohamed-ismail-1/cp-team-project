import React from 'react';
import { Link } from 'react-router-dom';
import './about.css';

const stats = [
  { number: '150+', label: 'Brands Scaled' },
  { number: '3.8x', label: 'Average Client ROI' },
  { number: '12M+', label: 'Leads Generated' },
  { number: '98%', label: 'Client Retention' },
];

const values = [
  {
    title: 'Data Over Guesswork',
    description: 'Every campaign is backed by real-time analytics, A/B testing, and conversion tracking.',
  },
  {
    title: 'Creative That Converts',
    description: 'We blend scroll-stopping design and sharp copywriting with proven growth psychology.',
  },
  {
    title: 'Full Transparency',
    description: 'No vanity metrics or hidden fees—just clear weekly reporting on revenue and growth.',
  },
];

const team = [
  { name: 'Aarav Nair', role: 'Founder & Growth Strategist', initials: 'AN' },
  { name: 'Meera Krishnan', role: 'Head of Creative & Brand', initials: 'MK' },
  { name: 'Rohan Desai', role: 'Paid Media Director', initials: 'RD' },
];

function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <span className="badge">Who We Are</span>
        <h1>We Turn Attention Into Measurable Revenue</h1>
        <p>
          We are a full-service digital marketing agency helping ambitious brands scale through
          performance marketing, creative storytelling, and conversion optimization.
        </p>
      </section>

      {/* Metrics Strip */}
      <section className="stats-grid">
        {stats.map((item, index) => (
          <div key={index} className="stat-card">
            <h2>{item.number}</h2>
            <p>{item.label}</p>
          </div>
        ))}
      </section>

      {/* Core Values */}
      <section className="values-section">
        <h2>How We Work</h2>
        <div className="values-grid">
          {values.map((val, index) => (
            <div key={index} className="value-card">
              <h3>{val.title}</h3>
              <p>{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Team */}
      <section className="team-section">
        <h2>Meet the Leadership</h2>
        <div className="team-grid">
          {team.map((member, index) => (
            <div key={index} className="team-card">
              <div className="avatar">{member.initials}</div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <h2>Ready to scale your brand?</h2>
        <p>Let’s build a custom growth roadmap tailored to your business goals.</p>
        <Link to="/contact" className="cta-button">
          Book a Free Strategy Call
        </Link>
      </section>
    </div>
  );
}

export default About;
