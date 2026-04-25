import React from 'react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container relative-wrapper">
        
        {/* Main Content Area */}
        <div className="testimonials-core">
           {/* Left side: Large B&W Image */}
           <div className="main-image-wrapper">
             <img 
                src="/testimonials_mom.png" 
                alt="Real mother and children" 
                className="main-photo"
             />
             
             {/* Floating Card 1: Bottom Left (Lila M.) */}
             <div className="review-card card-lila">
                <p className="r-text">
                  After just a week of using Olive, I feel more in control of my family's nutrition than ever before. It's empowering to make informed choices so quickly.
                </p>
                <div className="r-author">Lila M.</div>
                <div className="r-stars">★★★★★</div>
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop" className="r-avatar avatar-bottom-right" alt="Lila" />
             </div>
           </div>

           {/* Right side Text */}
           <div className="text-content">
             <h2>Real Mothers<br/>Real Results</h2>
             <a href="#" className="read-all-link">read all 3,147+ reviews <span>→</span></a>
           </div>
        </div>

        {/* Floating Card 2: Top Right (Megan L.) */}
        <div className="review-card card-megan">
           <p className="r-text">
             Olive has completely changed the way I shop for my family. I feel confident knowing exactly what's in our food before it ever hits our pantry.
           </p>
           <div className="r-author">Megan L.</div>
           <div className="r-stars">★★★★★</div>
           <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop" className="r-avatar avatar-bottom-right" alt="Megan" />
        </div>

        {/* Floating Card 3: Bottom Right (Tina B.) */}
        <div className="review-card card-tina">
           <p className="r-text">
             Meal planning used to be stressful. Now I scan, get recommendations, and feel great about what my kids are eating. It's that easy.
           </p>
           <div className="r-author">Tina B.</div>
           <div className="r-stars">★★★★★</div>
           <img src="https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=100&auto=format&fit=crop" className="r-avatar avatar-bottom-left" alt="Tina" />
        </div>

      </div>

      <style>{`
        .testimonials-section {
          padding: 80px 0 160px;
          background-color: var(--bg-primary); /* Assuming a white/pale background */
          overflow: hidden;
        }
        
        .relative-wrapper {
          position: relative;
          min-height: 600px;
          display: flex;
          align-items: center;
        }

        .testimonials-core {
          display: flex;
          align-items: center;
          gap: 60px;
          width: 100%;
          max-width: 900px; /* Keep the core content somewhat constrained */
        }

        .main-image-wrapper {
          position: relative;
          width: 450px;
          height: 500px;
          flex-shrink: 0;
        }
        .main-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 24px;
          filter: grayscale(100%) contrast(1.1); /* Black and white effect */
        }

        .text-content {
          flex: 1;
        }
        .text-content h2 {
          font-size: 3.5rem;
          color: #1A2E05;
          line-height: 1.1;
          margin-bottom: 16px;
          font-weight: 500;
          letter-spacing: -0.02em;
        }
        .read-all-link {
          color: #5A6D5A;
          font-size: 1rem;
          text-decoration: none;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .read-all-link:hover {
          color: #2D4F1E;
        }

        /* Review Cards Base */
        .review-card {
          position: absolute;
          background: white;
          padding: 24px 32px;
          border-radius: 16px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.06);
          width: 320px;
          z-index: 10;
        }
        .r-text {
          font-size: 0.9rem;
          color: #4A5D4A;
          line-height: 1.6;
          margin-bottom: 16px;
        }
        .r-author {
          font-weight: 700;
          color: #1A2E05;
          font-size: 0.95rem;
          margin-bottom: 4px;
        }
        .r-stars {
          color: #FACC15; /* Yellow stars */
          letter-spacing: 2px;
          font-size: 1.1rem;
        }

        /* Avatar styling */
        .r-avatar {
          position: absolute;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid white;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }
        .avatar-bottom-right {
          bottom: -10px;
          right: -10px;
        }
        .avatar-bottom-left {
          bottom: -10px;
          left: -10px;
        }

        /* Specific Positioning */
        .card-lila {
          bottom: -40px;
          left: -80px;
          width: 340px;
        }
        .card-megan {
          top: -40px;
          right: 20px;
        }
        .card-tina {
          bottom: 20px;
          right: -20px;
          width: 360px;
        }

        /* Floating animations for cards to make it dynamic */
        .card-lila { animation: float1 6s ease-in-out infinite alternate; }
        .card-megan { animation: float2 7s ease-in-out infinite alternate; }
        .card-tina { animation: float3 8s ease-in-out infinite alternate; }

        @keyframes float1 { 0% { transform: translateY(0); } 100% { transform: translateY(-15px); } }
        @keyframes float2 { 0% { transform: translateY(0); } 100% { transform: translateY(12px); } }
        @keyframes float3 { 0% { transform: translateY(0); } 100% { transform: translateY(-10px); } }

        @media (max-width: 992px) {
          .testimonials-core {
            flex-direction: column;
            text-align: center;
          }
          .main-image-wrapper {
            width: 100%;
            height: 400px;
          }
          .review-card {
            position: relative;
            top: auto !important;
            bottom: auto !important;
            left: auto !important;
            right: auto !important;
            margin: 20px auto;
            width: 90%;
            animation: none;
          }
          .relative-wrapper {
            display: block;
          }
        }
      `}</style>
    </section>
  );
}
