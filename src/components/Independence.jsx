import React from 'react';

export default function Independence() {
  return (
    <section className="independence-section container">
      <div className="independence-content">
        
        {/* Left Side: Large Pink Header */}
        <div className="ind-header">
          <h2>
            100% Independent.<br/>
            Always.
          </h2>
        </div>

        {/* Right Side: Descriptive Paragraph with multi-color styling */}
        <div className="ind-text">
          <p>
            <span className="text-olive">We never monetize</span> through brand deals, affiliate links, or ads — so <span className="text-olive">you can trust our recommendations</span> are always aligned with our users.
          </p>
        </div>

      </div>

      <style>{`
        .independence-section {
          padding: 80px 0;
        }
        
        .independence-content {
          display: flex;
          align-items: center;
          gap: 40px;
          max-width: 1000px;
          margin: 0 auto;
        }

        .ind-header {
          flex: 1;
        }
        .ind-header h2 {
          font-size: 4.5rem;
          line-height: 1.1;
          color: #FA9AAB; /* Soft Pink */
          font-weight: 700;
          letter-spacing: -0.04em;
        }

        .ind-text {
          flex: 1;
          padding-left: 20px;
        }
        .ind-text p {
          font-size: 1.25rem;
          line-height: 1.6;
          color: #2D4F1E; /* Dark Green */
          font-weight: 600;
          margin: 0;
        }
        .text-olive {
          color: #A7C957; /* Light Olive Green */
        }

        @media (max-width: 900px) {
          .independence-content {
            flex-direction: column;
            text-align: center;
          }
          .ind-text {
            padding-left: 0;
          }
          .ind-header h2 {
            font-size: 3.5rem;
          }
        }
        
        @media (max-width: 500px) {
           .ind-header h2 {
              font-size: 2.8rem;
           }
        }
      `}</style>
    </section>
  );
}
