import React from 'react';

export default function Features() {
  return (
    <section id="features" className="features-section container">
      <div className="features-header text-center mx-auto">
        <h2 className="features-title">
          How the Olive Food<br/>Scanner App Works
          <span className="avocado-icon ml-2">🥑</span>
        </h2>
      </div>

      <div className="features-grid">
        {/* Card 1 */}
        <div className="feature-card">
          <h3 className="card-title">Scan & Detect</h3>
          <div className="card-visual">
            <div className="scanner-frame">
              <div className="corner top-left"></div>
              <div className="corner top-right"></div>
              <div className="corner bottom-left"></div>
              <div className="corner bottom-right"></div>
              <div className="scanner-line"></div>
              <div className="mock-avocado-barcode">
                 <span style={{fontSize: '5rem'}}>🥑</span>
                 <div className="barcode-sticker">
                    <span className="lines">||| | || | |||</span>
                 </div>
              </div>
            </div>
          </div>
          <p className="card-desc">
            When you open Olive simply scan the barcode to instantly detect product ingredients. Olive's intuitive design means busy parents can quickly see which items contain harmful substances, delivering peace of mind with every scan.
          </p>
        </div>

        {/* Card 2 */}
        <div className="feature-card">
          <h3 className="card-title">Data Analysis & Validation</h3>
          <div className="card-visual">
            <div className="carousel-mock">
               <div className="carousel-item side">
                 <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=150&auto=format&fit=crop" alt="Food proxy" />
               </div>
               <div className="carousel-item side">
                 <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=150&auto=format&fit=crop" alt="Food proxy" />
               </div>
               <div className="carousel-item center">
                 {/* 3 images overlapping doing a CSS crossfade loop to 'rotate' the central data */}
                 <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=150&auto=format&fit=crop" alt="Food data 1" style={{animationDelay: '0s'}} />
                 <img src="https://images.unsplash.com/photo-1484723091792-20852ce45e96?q=80&w=150&auto=format&fit=crop" alt="Food data 2" style={{animationDelay: '2s'}} />
                 <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=150&auto=format&fit=crop" alt="Food data 3" style={{animationDelay: '4s'}} />
               </div>
               <div className="carousel-item side">
                 <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=150&auto=format&fit=crop" alt="Food proxy" />
               </div>
               <div className="carousel-item side">
                 <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=150&auto=format&fit=crop" alt="Food proxy" />
               </div>
            </div>
            <div className="safe-badge">
               <svg className="badge-icon" style={{marginRight: '6px', fill: 'currentColor'}} width="14" height="14" viewBox="0 0 512 512"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47 111-111c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/></svg>
               Safe to consume
            </div>
          </div>
          <p className="card-desc">
            After scanning, our food scanner app compares product data with an extensive, up-to-date food database. Using expert nutritional guidelines, Olive filters out potentially dangerous ingredients so you never have to second guess.
          </p>
        </div>

        {/* Card 3 */}
        <div className="feature-card">
          <h3 className="card-title">Actionable Insights & Recommendations</h3>
          <div className="card-visual flex-column">
             <div className="background-list">
                <div className="list-item faint step-1">Mediterranean Quinoa Salad</div>
                <div className="list-item step-2">Product 1</div>
                <div className="list-item faint step-3">Stuffed Bell Peppers with Rice</div>
             </div>
             <div className="floating-products">
               <img src="https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=120&auto=format&fit=crop" className="float-prod left-prod" alt="Product" />
               <img src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=120&auto=format&fit=crop" className="float-prod right-prod" alt="Product" />
             </div>
          </div>
          <p className="card-desc">
            Once analyzed, Olive provides tailored insights and healthier product suggestions. Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family's health & nutrition.
          </p>
        </div>
      </div>

      <style>{`
        .features-section {
          padding-top: 100px;
          padding-bottom: 80px;
        }
        .features-header {
          margin-bottom: 60px;
          position: relative;
          display: inline-block;
          left: 50%;
          transform: translateX(-50%);
        }
        .features-title {
          font-size: 3.5rem;
          line-height: 1.1;
          color: #1A2E05;
          position: relative;
        }
        .avocado-icon {
          position: absolute;
          right: -60px;
          top: -20px;
          font-size: 3.5rem;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .feature-card {
          background-color: rgba(244, 248, 244, 0.7); /* Light greenish-gray tint */
          border-radius: 24px;
          padding: 32px 24px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
        }
        .card-title {
          font-size: 1.15rem; /* reduced from 1.25rem */
          font-weight: 700;
          color: #1A2E05;
          margin-bottom: 24px;
          text-align: left;
        }
        .card-visual {
          flex: 1;
          min-height: 220px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          margin-bottom: 24px;
        }
        .card-desc {
          font-size: 0.85rem; /* Reduced from 1rem */
          color: #5A6D5A;
          line-height: 1.6;
        }

        /* Scan & Detect styling & ANIMATION */
        .scanner-frame {
          position: relative;
          width: 80%;
          height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .corner {
          position: absolute;
          width: 24px;
          height: 24px;
          border-color: #99A999;
          border-style: solid;
          border-width: 0;
          border-radius: 8px;
        }
        .top-left { top: 0; left: 0; border-top-width: 2px; border-left-width: 2px; border-top-left-radius: 12px; }
        .top-right { top: 0; right: 0; border-top-width: 2px; border-right-width: 2px; border-top-right-radius: 12px; }
        .bottom-left { bottom: 0; left: 0; border-bottom-width: 2px; border-left-width: 2px; border-bottom-left-radius: 12px; }
        .bottom-right { bottom: 0; right: 0; border-bottom-width: 2px; border-right-width: 2px; border-bottom-right-radius: 12px; }
        
        .scanner-line {
          position: absolute;
          bottom: 20px;
          left: 5%;
          width: 90%;
          height: 4px;
          background-color: #A7C957; /* brighter scanning effect */
          border-radius: 2px;
          box-shadow: 0 0 8px 2px rgba(167, 201, 87, 0.5);
          animation: scanLine 2.5s ease-in-out infinite;
          z-index: 10;
        }
        @keyframes scanLine {
          0%, 100% { bottom: 10%; opacity: 0.5; }
          50% { bottom: 85%; opacity: 1; }
        }

        .mock-avocado-barcode {
          position: relative;
          z-index: 2;
          animation: gentleBob 4s ease-in-out infinite;
        }
        @keyframes gentleBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .barcode-sticker {
          position: absolute;
          bottom: 10px;
          right: -10px;
          background: white;
          padding: 4px;
          transform: rotate(-10deg);
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .barcode-sticker .lines {
          font-family: monospace;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: -2px;
        }

        /* Carousel styling & ANIMATION */
        .carousel-mock {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          width: 100%;
          overflow: hidden;
          margin-bottom: 20px;
          animation: slidePan 6s ease-in-out infinite alternate;
        }
        @keyframes slidePan {
          0% { transform: translateX(5%); }
          100% { transform: translateX(-5%); }
        }

        .carousel-item {
          border-radius: 12px;
          overflow: hidden;
        }
        .carousel-item img {
           width: 100%;
           height: 100%;
           object-fit: cover;
        }
        .carousel-item.center {
          width: 80px;
          height: 120px;
          z-index: 2;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          transform: scale(1.05); /* Highlight center */
          position: relative;
        }
        .carousel-item.center img {
          position: absolute;
          top: 0;
          left: 0;
          opacity: 0;
          /* 3 images, 6 seconds total, 2 seconds each */
          animation: centerRotate 6s infinite;
        }
        @keyframes centerRotate {
          0%, 15% { opacity: 1; transform: scale(1); }
          25%, 90% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }

        .carousel-item.side {
          width: 60px;
          height: 90px;
          background-color: #E0E5E0;
          opacity: 0.5;
        }
        .carousel-item.side img {
          opacity: 0.7;
        }

        .safe-badge {
          background-color: rgba(167, 201, 87, 0.2);
          color: #2D4F1E;
          padding: 8px 16px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 14px;
          display: inline-flex;
          align-items: center;
          animation: pulseBadge 3s infinite;
        }
        @keyframes pulseBadge {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(0.97); opacity: 0.85; }
        }
        .badge-icon {
          animation: spinIcon 4s linear infinite;
        }
        @keyframes spinIcon {
          0%, 80% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Insights styling & ANIMATION */
        .flex-column {
           flex-direction: column;
        }
        .background-list {
          width: 100%;
          text-align: center;
          margin-bottom: -40px;
        }
        .list-item {
          background-color: rgba(220, 230, 220, 0.4);
          margin: 8px auto;
          padding: 8px;
          border-radius: 8px;
          font-size: 12px;
          width: 80%;
          color: #1A2E05;
          animation: listFade 4s infinite;
        }
        .list-item.step-1 { animation-delay: 0s; }
        .list-item.step-2 { animation-delay: 1s; }
        .list-item.step-3 { animation-delay: 2s; }
        @keyframes listFade {
          0%, 100% { background-color: rgba(220, 230, 220, 0.4); }
          50% { background-color: rgba(167, 201, 87, 0.2); }
        }

        .list-item.faint {
          opacity: 0.4;
        }
        .floating-products {
          position: relative;
          height: 130px;
          width: 100%;
          display: flex;
          justify-content: center;
        }
        .float-prod {
          width: 90px;
          height: 130px;
          object-fit: cover;
          border-radius: 12px;
          position: absolute;
          box-shadow: 0 8px 16px rgba(0,0,0,0.15);
          border: 2px solid white;
        }
        
        /* Floating logic for cards */
        .left-prod {
          transform: rotate(-10deg) translateX(-30px);
          z-index: 2;
          animation: floatLeft 4s ease-in-out infinite;
        }
        @keyframes floatLeft {
          0%, 100% { transform: rotate(-10deg) translateX(-30px) translateY(0px); }
          50% { transform: rotate(-6deg) translateX(-30px) translateY(-8px); }
        }
        
        .right-prod {
          transform: rotate(10deg) translateX(30px);
          z-index: 3;
          animation: floatRight 3.5s ease-in-out infinite;
        }
        @keyframes floatRight {
          0%, 100% { transform: rotate(10deg) translateX(30px) translateY(0px); }
          50% { transform: rotate(6deg) translateX(30px) translateY(-6px); }
        }

        @media (max-width: 992px) {
          .features-grid {
            grid-template-columns: 1fr;
          }
          .features-header {
             left: 0;
             transform: none;
             width: 100%;
          }
          .features-title {
             font-size: 2.5rem;
          }
          .avocado-icon {
             position: relative;
             right: 0;
             top: 0;
             display: inline-block;
          }
        }
      `}</style>
    </section>
  );
}
