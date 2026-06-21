import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Truck, Shield } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content animate-fade-in">
          <h1>Building Solid Foundations with <span className="highlight-green">Le-Cedar</span></h1>
          <p>The premium supplier of high-grade Stone Dust, Sharp Sand, and Boulders for your next major construction project.</p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">Our Products</Link>
            <Link to="/contact" className="btn btn-outline home-outline">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* Stats/Features Section */}
      <section className="features-section section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card glass">
              <div className="feature-icon"><CheckCircle size={40} /></div>
              <h3>Premium Quality</h3>
              <p>We supply only the finest graded materials, ensuring structural integrity for every build.</p>
            </div>
            <div className="feature-card glass">
              <div className="feature-icon"><Truck size={40} /></div>
              <h3>Fast Delivery</h3>
              <p>Reliable logistics meaning your materials arrive on-site, exactly when you need them.</p>
            </div>
            <div className="feature-card glass">
              <div className="feature-icon"><Shield size={40} /></div>
              <h3>Guaranteed Supply</h3>
              <p>With our vast network, we can handle projects of any scale without delays.</p>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default Home;
