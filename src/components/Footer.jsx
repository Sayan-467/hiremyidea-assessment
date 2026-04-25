import React from 'react';

export default function Footer() {
  return (
    <footer className="footer-section container">
      <div className="footer-card">
        
        <div className="footer-main">
          {/* Column 1: Explore */}
          <div className="footer-col col-explore">
            <h4 className="footer-heading">Explore More Olive Tools</h4>
            <ul className="footer-links">
              <li><a href="#">Explore Foods</a></li>
              <li><a href="#">Allergy Scanner App</a></li>
              <li><a href="#">Gluten Free Scanner</a></li>
              <li><a href="#">Dairy Free App</a></li>
              <li><a href="#">Food Ingredient Checker</a></li>
            </ul>
          </div>

          {/* Column 2: About */}
          <div className="footer-col col-about">
            <h4 className="footer-heading">About</h4>
            <ul className="footer-links">
              <li><a href="#">Blog</a></li>
              <li><a href="#">Email us</a></li>
              <li><a href="#">Contact us</a></li>
            </ul>
          </div>

          {/* Column 3: Newsletter */}
          <div className="footer-col col-newsletter">
             <div className="footer-logo">
               <span style={{fontSize: '32px', color: '#A7C957', fontWeight: 800, letterSpacing: '-1.5px'}}>
                 <span style={{fontSize: '36px', verticalAlign: 'middle'}}>🥑</span>live
               </span>
             </div>
             <p className="newsletter-text">
               Get the latest lab testing data sent directly to your inbox.
             </p>
             <div className="newsletter-form">
               <input type="email" placeholder="Enter Email address" className="nl-input" />
               <button className="nl-btn">Subscribe</button>
             </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="footer-divider" />

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <ul className="legal-links">
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Refund Policy</a></li>
            <li><a href="#">Medical Consent</a></li>
            <li><a href="#">Sign in</a></li>
          </ul>
          <div className="copyright">
            © 2026 Olive Inc.
          </div>
        </div>

      </div>

      <style>{`
        .footer-section {
          padding-bottom: 40px;
        }

        .footer-card {
          background-color: #3f6044; /* Match the specific medium-dark green */
          border-radius: 40px;
          padding: 60px 80px 40px;
          color: white;
        }

        .footer-main {
          display: flex;
          justify-content: space-between;
          margin-bottom: 60px;
          flex-wrap: wrap;
          gap: 40px;
        }

        .footer-col {
          flex: 1;
          min-width: 200px;
        }

        .col-explore { flex: 1.5; }
        .col-about { flex: 1; }
        .col-newsletter { flex: 2; }

        .footer-heading {
          font-size: 1.15rem;
          font-weight: 500;
          color: white;
          margin-bottom: 24px;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .footer-links a {
          color: #EAEAEA; /* Off-white */
          text-decoration: none;
          font-size: 1.05rem;
          font-weight: 400;
          transition: color 0.2s;
        }
        .footer-links a:hover {
          color: #A7C957;
        }

        .footer-logo {
          margin-bottom: 16px;
        }

        .newsletter-text {
          font-size: 1.05rem;
          color: #EAEAEA;
          line-height: 1.5;
          margin-bottom: 24px;
          max-width: 300px;
        }

        .newsletter-form {
          display: flex;
          gap: 12px;
        }

        .nl-input {
          flex: 1;
          background-color: rgba(255, 255, 255, 0.1); /* Transparent faint background */
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 99px;
          padding: 12px 24px;
          color: white;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .nl-input::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }
        .nl-input:focus {
          border-color: #A7C957;
        }

        .nl-btn {
          background-color: white;
          color: #1A2E05;
          border: none;
          border-radius: 99px;
          padding: 0 32px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .nl-btn:hover {
          transform: scale(1.05);
        }

        .footer-divider {
          border: none;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          margin-bottom: 24px;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .legal-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
        }

        .legal-links a {
          color: #EAEAEA;
          text-decoration: none;
          font-size: 0.95rem;
        }
        .legal-links a:hover {
          color: white;
        }

        .copyright {
          color: #EAEAEA;
          font-size: 0.95rem;
        }

        @media (max-width: 900px) {
          .footer-card { padding: 40px 30px; }
          .footer-main { flex-direction: column; }
          .footer-bottom { flex-direction: column; align-items: flex-start; }
          .newsletter-form { flex-direction: column; }
          .nl-btn { padding: 14px; }
        }
      `}</style>
    </footer>
  );
}
