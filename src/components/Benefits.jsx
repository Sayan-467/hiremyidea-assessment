import React from 'react';

export default function Benefits() {
  return (
    <section className="benefits-section">
      {/* Dark Green Banner Background */}
      <div className="benefits-banner">
        <div className="container">
          <div className="banner-content">
            <h2 className="banner-title">Health Benefits of Using Olive</h2>
            <div className="banner-desc-col">
              <p className="banner-desc">
                Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family's health.
              </p>
              <button className="btn apple-btn-white">
                <svg style={{marginRight: '8px', fill: 'currentColor'}} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 384 512"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
                Download for iOS
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container cards-container">
        
        {/* Card 1: Achieve Nutritional Clarity */}
        <div className="benefit-card offset-card">
          <div className="benefit-text">
            <h3>Achieve Nutritional Clarity</h3>
            <ul className="check-list">
              <li>
                <span className="check-icon">✓</span>
                Olive breaks down every ingredient into clear, actionable information.
              </li>
              <li>
                <span className="check-icon">✓</span>
                Olive scores products out of 100 based on additives, seedoils, processing level, and detected toxins.
              </li>
              <li>
                <span className="check-icon">✓</span>
                Our ranking system is designed by registered holistic health experts, ensuring you and your family make informed decisions and improve health outcomes.
              </li>
            </ul>
          </div>
          <div className="benefit-visual visual-green">
            <div className="visual-wrapper">
               {/* Mock UI for Ice cream analysis */}
               <div className="icecream-overlap">
                 <img src="https://images.unsplash.com/photo-1559703248-dcaaec9fab78?q=80&w=150&auto=format&fit=crop" className="overlap-img left" alt="Product" />
                 <img src="https://images.unsplash.com/photo-1570197781417-0a82375c9371?q=80&w=150&auto=format&fit=crop" className="overlap-img center" alt="Straus Ice Cream" />
                 <img src="https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=150&auto=format&fit=crop" className="overlap-img right" alt="Product" />
               </div>
               <div className="score-card">
                 <div className="score-icon">🍧</div>
                 <div className="score-info">
                   <div className="score-name">Straus Ice Cream</div>
                   <div className="score-val"><strong>96/100</strong> <span style={{color:'#2D4F1E', fontSize:'12px'}}>Excellent</span></div>
                 </div>
               </div>
               <div className="analysis-panels">
                 <div className="panel pos-panel">
                   <div className="panel-title"><span className="p-icon">✓</span> Positives</div>
                   <div className="pill-rows">
                     <div className="pill w-40"></div><div className="pill w-30"></div><div className="pill w-20"></div>
                     <div className="pill w-50"></div><div className="pill w-40"></div>
                   </div>
                 </div>
                 <div className="panel neg-panel">
                   <div className="panel-title" style={{color: '#E63946'}}><span className="n-icon">×</span> Negatives</div>
                   <div className="pill-rows">
                     <div className="pill w-30"></div><div className="pill w-40"></div><div className="pill w-20"></div>
                     <div className="pill w-50"></div><div className="pill w-30"></div>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* Card 2: Proactive Ingredient Filtering */}
        <div className="benefit-card">
          <div className="benefit-text">
            <h3>Proactive Ingredient Filtering</h3>
            <ul className="check-list">
              <li>
                <span className="check-icon">✓</span>
                Olive flags harmful additives and controversial ingredients before they become mainstream concerns.
              </li>
              <li>
                <span className="check-icon">✓</span>
                Keeps you ahead of potential food safety concerns.
              </li>
              <li>
                <span className="check-icon">✓</span>
                Gives busy parents the confidence to make safer food choices every time.
              </li>
            </ul>
          </div>
          <div className="benefit-visual visual-pink">
             <div className="tilted-container">
                <div className="marquee-row row-1">
                  <div className="t-pill ok">✓ Plant-Based</div>
                  <div className="t-pill ok">✓ Low PFAS</div>
                  <div className="t-pill ok">✓ 100% Whole Grain</div>
                  <div className="t-pill ok">✓ Rich in Antioxidants</div>
                  <div className="t-pill ok">✓ Plant-Based</div>
                  <div className="t-pill ok">✓ Low PFAS</div>
                </div>
                
                <div className="marquee-row row-2">
                  <div className="t-pill bad">× BHA</div>
                  <div className="t-pill bad">× Potassium Sorbate</div>
                  <div className="t-pill bad">× Xanthan Gum</div>
                  <div className="t-pill bad">× Sodium Benzoate</div>
                  <div className="t-pill bad">× Palm Oil</div>
                  <div className="t-pill bad">× BHA</div>
                </div>

                <div className="marquee-row row-3">
                  <div className="t-pill ok">✓ No Added Sugar</div>
                  <div className="t-pill ok">✓ Gluten-Free</div>
                  <div className="t-pill bad">× Aspartame</div>
                  <div className="t-pill ok">✓ Non-GMO</div>
                  <div className="t-pill ok">✓ No Added Sugar</div>
                  <div className="t-pill ok">✓ Gluten-Free</div>
                </div>
             </div>
          </div>
        </div>

        {/* Card 3: Real Health Outcomes for Your Family */}
        <div className="benefit-card mb-0">
          <div className="benefit-text">
            <h3>Real Health Outcomes for Your Family</h3>
            <ul className="check-list">
              <li>
                <span className="check-icon">✓</span>
                Empowers parents to feel more in control of their family's health.
              </li>
              <li>
                <span className="check-icon">✓</span>
                Delivers personalized suggestions for healthier food choices.
              </li>
              <li>
                <span className="check-icon">✓</span>
                Promotes long-term well-being through informed, balanced decisions.
              </li>
            </ul>
          </div>
          <div className="benefit-visual visual-yellow">
             <img src="/avocado_family.png" style={{width: '100%', height:'100%', objectFit: 'cover', borderRadius: '24px'}} alt="Healthy family" />
          </div>
        </div>

      </div>

      <style>{`
        .benefits-section {
          background-color: var(--bg-primary);
          padding-bottom: 100px;
        }
        
        .benefits-banner {
          background-color: #3D5A3E; /* Dark Green */
          color: white;
          padding: 100px 0 160px; /* Extra bottom padding for card overlap */
        }
        .banner-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: center;
        }
        .banner-title {
          font-size: 3.5rem;
          color: white;
          line-height: 1.1;
          letter-spacing: -1px;
        }
        .banner-desc {
          font-size: 1.15rem;
          line-height: 1.5;
          margin-bottom: 24px;
        }
        .apple-btn-white {
          background-color: white;
          color: #1A2E05;
          padding: 14px 28px;
          font-size: 15px;
          border-radius: 99px;
          font-weight: 600;
          transition: transform 0.2s;
        }
        .apple-btn-white:hover {
          transform: scale(1.05);
        }
        
        .cards-container {
          position: relative;
          z-index: 10;
        }
        
        .benefit-card {
          background-color: white;
          border-radius: 32px;
          display: flex;
          box-shadow: 0 15px 35px rgba(0,0,0,0.03);
          margin-bottom: 32px;
          overflow: hidden;
        }
        .offset-card {
          margin-top: -80px; 
        }
        
        .benefit-text {
          flex: 1;
          padding: 60px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .benefit-text h3 {
          font-size: 2.2rem;
          color: #1A2E05;
          margin-bottom: 32px;
          font-weight: 500;
          letter-spacing: -0.02em;
        }
        .check-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .check-list li {
          display: flex;
          gap: 16px;
          color: #4A5D4A;
          font-size: 1.05rem;
          line-height: 1.5;
        }
        .check-icon {
          background-color: #2D4F1E;
          color: white;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-size: 14px;
          flex-shrink: 0;
          margin-top: 2px;
        }
        
        .benefit-visual {
          flex: 1;
          margin: 20px;
          border-radius: 24px;
          position: relative;
          overflow: hidden;
          min-height: 400px;
        }
        .visual-green { background-color: #C1D5C1; padding: 30px; display: flex; flex-direction: column; align-items: center;}
        .visual-pink { background-color: #FBD7DF; overflow: hidden; position: relative;}
        .visual-yellow { background-color: #F8F5CE; padding: 20px;}

        /* Card 1 specific styles */
        .visual-wrapper {
          width: 100%;
          max-width: 320px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .icecream-overlap {
          display: flex;
          justify-content: center;
          position: relative;
          height: 140px;
        }
        .overlap-img {
          width: 100px;
          height: 140px;
          border-radius: 16px;
          object-fit: cover;
          position: absolute;
          border: 4px solid white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .overlap-img.left { left: 10px; transform: rotate(-8deg); z-index: 1;}
        .overlap-img.center { z-index: 2;}
        .overlap-img.right { right: 10px; transform: rotate(8deg); z-index: 1;}
        
        .score-card {
          background-color: rgba(255,255,255,0.7);
          border-radius: 12px;
          padding: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .score-icon { width: 40px; height: 40px; background: white; border-radius: 8px; display:flex; align-items:center; justify-content:center; font-size:20px;}
        .score-name { font-weight: 600; color: #1A2E05;}
        
        .analysis-panels {
          display: flex;
          gap: 12px;
        }
        .panel {
          flex: 1;
          background-color: rgba(255,255,255,0.5);
          border-radius: 12px;
          padding: 16px;
        }
        .panel-title {
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 6px;
          color: #2D4F1E;
        }
        .p-icon, .n-icon {
          width: 16px; height: 16px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 10px;
        }
        .p-icon { background: #2D4F1E; }
        .n-icon { background: #E63946; }
        
        .pill-rows { display: flex; flex-wrap: wrap; gap: 6px; }
        .pill { height: 12px; background: rgba(255,255,255,0.8); border-radius: 6px; }
        .w-20 { width: 20%; } .w-30 { width: 30%; } .w-40 { width: 40%; } .w-50 { width: 50%; }

        /* Card 2 specific styles & ANIMATION */
        .tilted-container {
           position: absolute;
           width: 200%;
           height: 200%;
           top: -50%;
           left: -50%;
           transform: rotate(-15deg);
           display: flex;
           flex-direction: column;
           gap: 20px;
           align-items: center;
           justify-content: center;
        }
        .marquee-row {
           display: flex;
           gap: 20px;
           white-space: nowrap;
        }
        
        .row-1 {
           animation: scrollMarqueeRight 18s linear infinite;
        }
        .row-2 {
           animation: scrollMarqueeLeft 22s linear infinite;
        }
        .row-3 {
           animation: scrollMarqueeRight 15s linear infinite;
        }
        
        @keyframes scrollMarqueeLeft {
           0% { transform: translateX(10%); }
           100% { transform: translateX(-40%); }
        }
        @keyframes scrollMarqueeRight {
           0% { transform: translateX(-40%); }
           100% { transform: translateX(10%); }
        }

        .t-pill {
           padding: 10px 20px;
           border-radius: 24px;
           font-size: 14px;
           font-weight: 500;
           box-shadow: 0 4px 12px rgba(0,0,0,0.06);
           white-space: nowrap;
           flex-shrink: 0;
           transition: transform 0.2s;
        }
        .t-pill:hover {
           transform: scale(1.05); /* Interactive hover */
        }
        .t-pill.ok {
           background-color: rgba(255,255,255,0.7);
           backdrop-filter: blur(4px);
           color: #1A2E05;
        }
        .t-pill.bad {
           background-color: rgba(216, 178, 188, 0.7);
           backdrop-filter: blur(4px);
           color: #1A2E05;
        }

        .mb-0 { margin-bottom: 0; }

        @media (max-width: 992px) {
          .banner-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .benefit-card {
            flex-direction: column;
          }
          .offset-card {
            margin-top: -40px;
          }
          .benefit-visual {
            min-height: 300px;
          }
        }
      `}</style>
    </section>
  );
}
