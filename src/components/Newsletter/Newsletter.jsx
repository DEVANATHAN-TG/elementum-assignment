import './Newsletter.css';
import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <section className="newsletter">
      <div className="container newsletter-container">
        <div className="newsletter-content">
          <h2 className="newsletter-title">
            Subscribe to <br />
            <span className="underline-orange">our newsletter</span>
          </h2>
          <p className="newsletter-subtitle">
            To make your stay special and even more memorable
          </p>

          <button className="newsletter-button">
            Subscribe Now
          </button>
        </div>

        <div className="newsletter-decor">
            <div className="purple-orb"></div>
        </div>
      </div>
    </section>
  );
}
