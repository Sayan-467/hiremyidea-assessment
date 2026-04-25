export default function Hero() {
  return (
    <section className="hero section container text-center">
      <div className="hero-content">
        <div className="trusted-badge d-flex align-center justify-center mx-auto mb-4">
          <div className="avatars d-flex">
            <div className="avatar"></div>
            <div className="avatar"></div>
            <div className="avatar"></div>
            <div className="avatar"></div>
            <div className="avatar"></div>
          </div>
          <span className="trusted-text">Trusted by thousands of healthy families</span>
        </div>

        <h1>The Safest Way to<br/>Shop for Groceries</h1>
        
        <p className="hero-subtext mx-auto">
          Use the Olive Food Scanner App to Instantly Eliminate<br/>
          Harmful Ingredients from Your Family's Diet and Get<br/>
          Expert-Backed Food Insights
        </p>
        
        <div className="cta-wrapper">
          <button className="btn btn-primary apple-btn">
            <svg style={{marginRight: '8px', fill: 'currentColor'}} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 384 512"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
            Download for iOS
          </button>
        </div>
      </div>
      
      <div className="hero-visual-center">
        
        {/* Left Floating Image */}
        <div className="floating-side-image left-float">
          <div className="glass-border">
            <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=200&auto=format&fit=crop" alt="Grocery Shelf" />
          </div>
        </div>

        <div className="mockup-container">
          <div className="mockup-frame-center">
             <img src="https://images.unsplash.com/photo-1607349913338-fca6f7fc42d0?q=80&w=600&auto=format&fit=crop" alt="Olive Scanner App" className="mockup-image-center" />
          </div>
        </div>

        {/* Right Floating Image */}
        <div className="floating-side-image right-float">
          <div className="glass-border">
            <img src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=200&auto=format&fit=crop" alt="Grocery Shelf" />
          </div>
        </div>

      </div>

      <style>{`
        .hero {
          padding-top: 40px;
          min-height: auto;
          overflow-x: hidden;
        }
        .mx-auto {
          margin-left: auto;
          margin-right: auto;
        }
        .trusted-badge {
          background-color: transparent;
          gap: 12px;
        }
        .avatars {
          display: flex;
        }
        .avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background-color: #E0E5E0;
          border: 2px solid var(--bg-primary);
          margin-left: -12px;
        }
        .avatar:first-child {
          margin-left: 0;
          background-color: #A7C957;
        }
        .avatar:nth-child(2) { background-color: #E63946; }
        .avatar:nth-child(3) { background-color: #2D4F1E; }
        .trusted-text {
          font-size: 13px;
          color: #718071;
          font-weight: 500;
        }
        .hero-content h1 {
          font-size: 5rem;
          line-height: 1.05;
          margin-bottom: 32px;
          letter-spacing: -0.04em;
          color: #1A2E05; /* Really dark green */
        }
        .hero-subtext {
          font-size: 1.3rem;
          color: #5A6D5A;
          margin-bottom: 40px;
          max-width: 800px;
          line-height: 1.5;
        }
        .cta-wrapper {
          margin-bottom: 80px;
        }
        .apple-btn {
          background-color: #1A2E05;
          padding: 14px 32px;
          font-size: 16px;
          font-weight: 600;
          transition: transform 0.2s;
        }
        .apple-btn:hover {
          transform: scale(1.05);
        }
        
        .hero-visual-center {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: 40px;
          width: 100%;
        }
        
        .mockup-container {
          position: relative;
          width: 350px;
          z-index: 10;
        }
        .mockup-frame-center {
          background-color: #EFEFEF;
          border-radius: 48px;
          padding: 12px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          border: 8px solid #E8E8E8;
          z-index: 10;
          position: relative;
        }
        .mockup-image-center {
          width: 100%;
          border-radius: 36px;
          display: block;
        }

        /* Floating Side Images with Glass Border */
        .floating-side-image {
          position: absolute;
          width: 250px;
          height: 180px;
          z-index: 5;
        }
        .left-float {
          left: 50%;
          margin-left: -380px;
          opacity: 0.6;
          animation: floatSlowLeft 6s ease-in-out infinite alternate;
        }
        .right-float {
          right: 50%;
          margin-right: -380px;
          opacity: 0.6;
          animation: floatSlowRight 7s ease-in-out infinite alternate;
        }
        
        .glass-border {
          background-color: rgba(255, 255, 255, 0.6);
          padding: 12px;
          border-radius: 32px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          backdrop-filter: blur(4px);
        }
        .glass-border img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 20px;
          display: block;
        }

        @keyframes floatSlowLeft {
          0% { transform: translateY(0px) scale(0.95); opacity: 0.5; }
          100% { transform: translateY(-20px) scale(1); opacity: 0.8; }
        }
        
        @keyframes floatSlowRight {
          0% { transform: translateY(-10px) scale(0.95); opacity: 0.5; }
          100% { transform: translateY(15px) scale(1.05); opacity: 0.8; }
        }

        @media (max-width: 992px) {
          .hero-content h1 {
            font-size: 3rem;
          }
          .hero-subtext {
            font-size: 1.1rem;
          }
          .left-float, .right-float {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
