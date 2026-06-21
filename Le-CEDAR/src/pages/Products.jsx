import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Products.css';

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Stone Dust",
      desc: "Fine greyish-white particles from crushed stones, ideal for binding and filling. Often used in block making, paving, and screeding.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Crushed_stone.jpg/800px-Crushed_stone.jpg",
      tag: "Binding"
    },
    {
      id: 2,
      name: "Sharp Sand",
      desc: "Coarse granular material essential for concrete mixtures and heavy-duty structural applications. Free from impurities ensuring maximum strength.",
      img: "https://images.pexels.com/photos/112269/pexels-photo-112269.jpeg?auto=compress&cs=tinysrgb&w=800",
      tag: "Concrete"
    },
    {
      id: 3,
      name: "Boulders",
      desc: "Large, robust quarried stones. Perfect for heavy civil engineering, retaining walls, landscaping, and foundation fortification.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Rock_boulders.jpg/800px-Rock_boulders.jpg",
      tag: "Structural"
    }
  ];

  return (
    <div className="products-page page-padding animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1>Our Products</h1>
          <p>Premium materials for structures that last.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="products-grid">
            {products.map((item) => (
              <div key={item.id} className="product-card">
                <div className="product-img-wrapper">
                  <div className="product-tag">{item.tag}</div>
                  <img src={item.img} alt={item.name} className="product-img" />
                </div>
                <div className="product-info">
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                  <Link to="/contact" className="btn btn-outline product-btn">
                    Inquire Now <ArrowRight size={16} style={{marginLeft: '0.5rem'}}/>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="cta-section">
        <div className="container cta-container glass">
          <h2>Need to Buy in Bulk?</h2>
          <p>We handle orders of all sizes. Contact us today to discuss your project requirements and receive a competitive quote.</p>
          <Link to="/contact" className="btn btn-primary">Get a Free Quote</Link>
        </div>
      </section>
    </div>
  );
};

export default Products;
