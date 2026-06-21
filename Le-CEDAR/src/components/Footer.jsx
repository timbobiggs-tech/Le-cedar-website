import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col">
          <h3 className="footer-logo">
            <span className="logo-red">Le</span>-<span className="logo-green">Cedar</span>
          </h3>
          <p className="footer-desc">
            Your trusted partner in high-quality construction materials. We supply premium Stone Dust, Sharp Sand, and Boulders directly to your site.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">Our Products</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Info</h4>
          <ul className="footer-contact">
            <li><MapPin size={18} /> 123 Construction Hub, City, Country</li>
            <li><Phone size={18} /> +123 456 7890</li>
            <li><Mail size={18} /> info@le-cedar.com</li>
          </ul>
        </div>

      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Le-Cedar Construction. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
