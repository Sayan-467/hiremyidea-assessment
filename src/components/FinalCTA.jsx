import React from 'react';

export default function FinalCTA() {
  return (
    <section className="final-cta-section container">
      <div className="final-cta-card">
        
        {/* Background Image and Gradient Overlay */}
        <div className="bg-image"></div>
        <div className="bg-overlay"></div>

        {/* Vector Line Art Overlays */}
        {/* Top left decorative curve */}
        <svg className="vector-tl" width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0C60 0 160 20 120 180" stroke="white" strokeWidth="2" strokeOpacity="0.4" fill="none"/>
        </svg>

        {/* Bottom right avocado character outline */}
        <svg className="vector-br" width="300" height="400" viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Stem/leaf */}
          <path d="M180 50 Q160 30 180 10 Q200 30 180 50" stroke="white" strokeWidth="3" strokeOpacity="0.8" fill="none"/>
          {/* Avocado Body */}
          <path d="M220 200 C280 250 300 350 250 400 C200 450 50 400 30 300 C10 200 100 100 150 100 C180 100 200 150 220 200Z" stroke="white" strokeWidth="3" strokeOpacity="0.8" fill="none"/>
        </svg>

        {/* Content Area */}
        <div className="content-wrapper">
          <h2>Keep your family<br/>safe with Olive</h2>
          
          <ul className="cta-checklist">
            <li>
              <span className="check-circle">✓</span>
              Effortless food scanning
            </li>
            <li>
              <span className="check-circle">✓</span>
              Peace of mind for parents
            </li>
            <li>
              <span className="check-circle">✓</span>
              Healthy product recommendations
            </li>
          </ul>

          <button className="btn apple-btn-white mt-8">
            <svg style={{marginRight: '8px', fill: 'currentColor'}} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 384 512"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
            Download for iOS
          </button>
        </div>

      </div>

      <style>{`
        .final-cta-section {
          padding-bottom: 120px;
        }

        .final-cta-card {
          position: relative;
          width: 100%;
          border-radius: 32px;
          overflow: hidden;
          min-height: 500px;
          display: flex;
          align-items: center;
          padding: 80px 60px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }

        /* Background Image (Using Unsplash family eating pizza as proxy) */
        .bg-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url('https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1200&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          z-index: 1;
        }

        /* Dark fading gradient overlay */
        .bg-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to right, rgba(26, 46, 5, 0.95) 10%, rgba(26, 46, 5, 0.6) 50%, rgba(26, 46, 5, 0) 100%);
          z-index: 2;
        }

        /* Vectors */
        .vector-tl {
          position: absolute;
          top: 0;
          left: 0;
          z-index: 3;
        }
        .vector-br {
          position: absolute;
          bottom: -50px;
          right: 50px;
          z-index: 3;
        }

        /* Content Layer */
        .content-wrapper {
          position: relative;
          z-index: 10;
          max-width: 600px;
          color: white;
        }

        .content-wrapper h2 {
          font-size: 3.5rem;
          line-height: 1.1;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-bottom: 32px;
          color: white;
        }

        .cta-checklist {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .cta-checklist li {
          display: flex;
          align-items: center;
          gap: 16px;
          font-size: 1.25rem;
          font-weight: 500;
          color: white;
        }

        .check-circle {
          background-color: white;
          color: #1A2E05;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: bold;
        }

        .mt-8 { margin-top: 40px; }

        .apple-btn-white {
           background-color: white;
           color: #1A2E05;
           padding: 16px 36px;
           font-size: 1.05rem;
           font-weight: 700;
           border-radius: 99px;
           transition: transform 0.2s, background-color 0.2s;
           display: inline-flex;
           align-items: center;
           border: none;
           cursor: pointer;
        }
        
        .apple-btn-white:hover {
           transform: scale(1.05);
           background-color: #f8f8f8;
        }

        @media (max-width: 768px) {
          .final-cta-card { padding: 60px 30px; }
          .bg-overlay { background: linear-gradient(to right, rgba(26, 46, 5, 0.95) 0%, rgba(26, 46, 5, 0.8) 100%); }
          .content-wrapper h2 { font-size: 2.5rem; }
          .cta-checklist li { font-size: 1.1rem; }
          .vector-br { right: -50px; opacity: 0.5; }
        }
      `}</style>
    </section>
  );
}
