import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-logo">Elementum</div>
          <p className="footer-tagline">
            The simple thing about Elementum <br />
            is that it is just a home.
          </p>
          <div className="footer-subscribe">
            <input type="email" placeholder="Enter your email" />
            <button>&rarr;</button>
          </div>
        </div>

        <div className="footer-nav">
          <div className="footer-column">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#pricing">Pricing</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-title">Help</h4>
            <ul className="footer-links">
              <li><a href="#support">Support</a></li>
              <li><a href="#privacy">Privacy</a></li>
              <li><a href="#terms">Terms</a></li>
            </ul>
          </div>

          <div className="footer-column social">
            <h4 className="footer-title">Follow Us</h4>
            <div className="social-links-row">
              <span className="social-icon">Li</span>
              <span className="social-icon">Fb</span>
              <span className="social-icon">Tw</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; 2024 Elementum. All rights reserved.</p>
      </div>
    </footer>
  );
}
