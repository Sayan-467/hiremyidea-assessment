import React from 'react';

export default function CTA() {
  return (
    <section className="cta-section container">
      <div className="cta-card">
        
        {/* Arch U-shaped Image Wrapper */}
        <div className="cta-image-wrapper">
          <div className="rotating-images">
            <img 
               src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1000&auto=format&fit=crop" 
               alt="Healthy plate" 
               className="slide img-1" 
            />
            <img 
               src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop" 
               alt="Healthy salad" 
               className="slide img-2" 
            />
            <img 
               src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop" 
               alt="Fresh bowl" 
               className="slide img-3" 
            />
          </div>
        </div>

        {/* Text Details Area */}
        <div className="cta-content">
          <h2>Protect Your Family<br/>From Hidden Toxins</h2>
          <button className="btn apple-btn-white">Sign up for Olive today</button>
        </div>

      </div>

      <style>{`
        .cta-section {
          padding-top: 40px;
          padding-bottom: 80px;
        }
        
        .cta-card {
           background-color: #3D5A3E; /* Dark Olive matching the screenshot */
           border-radius: 40px;
           overflow: hidden; /* Constrain top corners */
           box-shadow: 0 20px 40px rgba(0,0,0,0.1);
           margin: 0 auto;
           max-width: 900px;
        }

        .cta-image-wrapper {
           width: 100%;
           height: 480px;
           position: relative;
           background-color: #EAEAE0;
           /* This creates the massive U-shape curve at the bottom cutting into the green */
           border-bottom-left-radius: 50% 25%;
           border-bottom-right-radius: 50% 25%;
           overflow: hidden;
           z-index: 2;
        }

        .rotating-images {
           position: relative;
           width: 100%;
           height: 100%;
        }

        .slide {
           position: absolute;
           top: 0;
           left: 0;
           width: 100%;
           height: 100%;
           object-fit: cover;
           opacity: 0;
           animation: crossfade 15s infinite;
        }

        /* 
          15s total per cycle.
          Each stays opaque for approx 3s, fades out over 2s.
          3 images * 5s each = 15s
        */
        .img-1 { animation-delay: 0s; }
        .img-2 { animation-delay: 5s; }
        .img-3 { animation-delay: 10s; }

        @keyframes crossfade {
           0%   { opacity: 0; transform: scale(1.05); }
           5%   { opacity: 1; transform: scale(1.03); }  /* Fade in */
           25%  { opacity: 1; transform: scale(1.01); }  /* Hold */
           35%  { opacity: 0; transform: scale(1); }     /* Fade out */
           100% { opacity: 0; transform: scale(1); }     /* Stay hidden until turn */
        }

        .cta-content {
           padding: 60px 20px 80px;
           text-align: center;
           z-index: 1;
           position: relative;
        }

        .cta-content h2 {
           font-size: 3.5rem;
           color: white;
           line-height: 1.15;
           margin-bottom: 40px;
           font-weight: 600;
           letter-spacing: -0.03em;
        }

        .apple-btn-white {
           background-color: white;
           color: #2D4F1E;
           padding: 16px 36px;
           font-size: 1.05rem;
           font-weight: 700;
           border-radius: 99px;
           transition: transform 0.2s, background-color 0.2s;
           display: inline-flex;
           align-items: center;
        }
        
        .apple-btn-white:hover {
           transform: scale(1.05);
           background-color: #f8f8f8;
        }

        @media (max-width: 768px) {
           .cta-card { border-radius: 24px; }
           .cta-image-wrapper { 
              height: 300px; 
              border-bottom-left-radius: 50% 15%;
              border-bottom-right-radius: 50% 15%;
           }
           .cta-content h2 { font-size: 2.2rem; margin-bottom: 24px; }
           .apple-btn-white { padding: 14px 28px; font-size: 1rem; }
        }
      `}</style>
    </section>
  );
}
