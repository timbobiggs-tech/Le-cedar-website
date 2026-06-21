import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about page-padding animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1>About Le-Cedar</h1>
          <p>Your foundation for success.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title" style={{ textAlign: 'left' }}>Our Mission</h2>
              <p>
                At Le-Cedar, we bridge the gap between quality natural resources and top-tier construction projects. 
                Our mission is to consistently deliver premium building materials, such as Stone Dust, Sharp Sand, and Boulders, 
                ensuring that your structures stand the test of time.
              </p>
              <p>
                Founded on principles of integrity, reliability, and excellence, we have quickly become the go-to 
                supplier for contractors and property developers. We understand that delays cost money, which is why 
                our logistics network ensures perfectly timed deliveries.
              </p>
            </div>
            <div className="about-image-grid">
              <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Construction Site" className="img-main" />
              <img src="https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Materials" className="img-sub" />
            </div>
          </div>
        </div>
      </section>
      
      <section className="section bg-black text-white">
        <div className="container core-values">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-box">
              <h3>Quality First</h3>
              <p>We source only the best raw materials to guarantee structural safety.</p>
            </div>
            <div className="value-box">
              <h3>Dependability</h3>
              <p>When we commit to a delivery timeline, we stick to it. Period.</p>
            </div>
            <div className="value-box">
              <h3>Customer Focus</h3>
              <p>Your success is our success. We tailor our services to meet your specific project needs.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
