import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page page-padding animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We are ready to build with you.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-container">
            {/* Contact Info Sidebar */}
            <div className="contact-info bg-black text-white">
              <h2>Get In Touch</h2>
              <p className="mb-4">Whether you need a quote for bulk orders or have questions about our materials, our team is here to help.</p>
              
              <div className="info-item">
                <MapPin className="info-icon" />
                <div>
                  <h4>Head Office</h4>
                  <p>123 Construction Hub<br/>Industrial Area, City 10001</p>
                </div>
              </div>

              <div className="info-item">
                <Phone className="info-icon" />
                <div>
                  <h4>Phone</h4>
                  <p>+123 456 7890<br/>+098 765 4321</p>
                </div>
              </div>

              <div className="info-item">
                <Mail className="info-icon" />
                <div>
                  <h4>Email</h4>
                  <p>sales@le-cedar.com<br/>info@le-cedar.com</p>
                </div>
              </div>

              <div className="info-item">
                <Clock className="info-icon" />
                <div>
                  <h4>Business Hours</h4>
                  <p>Mon - Fri: 8:00 AM - 6:00 PM<br/>Sat: 9:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container glass">
              <h2>Send us a Message</h2>
              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" placeholder="John Doe" required />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" placeholder="john@example.com" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" placeholder="+123 456 7890" />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select id="subject">
                    <option>Stone Dust Inquiry</option>
                    <option>Sharp Sand Inquiry</option>
                    <option>Boulders Inquiry</option>
                    <option>General Support</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" rows="5" placeholder="Tell us about your project requirements..." required></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-100">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
