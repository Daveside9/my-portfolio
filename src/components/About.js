import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-container">
      <div className="container">
        <div className="section-header">
          <h1>About Me</h1>
          <p>Product-minded builder combining AI-assisted development with business analysis</p>
        </div>
        
        <div className="about-content">
          <div className="about-image">
            <img
              src="/images/yanom.png"
              alt="Yanom David - Software Developer"
              className="profile-picture"
            />
          </div>
          
          <div className="about-text">
            <p>
              I turn business requirements into working digital products. My approach combines
              backend development, systems thinking, and AI-assisted implementation to deliver
              authenticated workflows, data integrations, dashboards, and practical automation.
            </p>
            <p>
              I define the problem, map requirements and user roles, guide the implementation,
              test features, review results, and iterate until the product is useful and reliable.
              AI is a development tool in that process, not a substitute for product judgement.
            </p>
            <p>
              I value transparency, practical problem-solving, and continuous learning, and I want to
              contribute to teams that use AI thoughtfully to move from ideas to working products.
            </p>
            

          </div>
        </div>



        {/* Personal Information - Simplified */}
        <div className="about-details">
          <div className="about-column">
            <h3>Professional Profile</h3>
            <p><strong>Location:</strong> Kaduna, Nigeria</p>
            <p><strong>Education:</strong> Secondary Education (WAEC 2010)</p>
            <p><strong>Languages:</strong> English, Jaba, Koro</p>
            <p><strong>Focus:</strong> AI-assisted product building &amp; business analysis</p>
            <p><strong>Tools:</strong> AI coding assistants, Python, Django, MongoDB</p>
            <p><strong>Approach:</strong> Guide development, test results, and iterate</p>
          </div>
          
          <div className="about-column">
            <h3>What Drives Me</h3>
            <p><strong>Mission:</strong> Creating technology solutions that solve real business problems</p>
            <p><strong>Vision:</strong> Bridging the gap between technology and business strategy</p>
            <p><strong>Values:</strong> Innovation, Excellence, Continuous Learning</p>
            <p><strong>Interests:</strong> Sports, Technology Trends, Business Strategy</p>
            <p><strong>Goal:</strong> Building impactful software that drives business success</p>
            <p><strong>Passion:</strong> Turning complex challenges into elegant solutions</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
