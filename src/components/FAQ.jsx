import React from 'react';

export default function FAQ() {
  const faqs = [
    { 
      q: "What is the Food Scanner App and how does it work?", 
      a: "Olive is a comprehensive tool designed to help busy parents make informed food choices. By scanning product barcodes, it quickly identifies harmful ingredients and suggests safer alternatives, ensuring that you always stay ahead of potential health risks." 
    },
    { 
      q: "How does Olive ensure the accuracy of the Food Scanner App results?", 
      a: "Olive leverages an extensive, up-to-date food database and expert nutritional guidelines to offer precise feedback. The Food Scanner App cross-references real-world data with independent analyses to deliver reliable, actionable insights tailored for your family's needs." 
    },
    { 
      q: "Which products can I scan with the Food Scanner App?", 
      a: "Olive is versatile, allowing you to scan a wide range of food and bottled water products. Olive's technology is designed to pinpoint nutritional details and detect potential contaminants, making it easier than ever to keep your family safe." 
    },
    { 
      q: "Can the Food Scanner App be customized to my family's dietary needs?", 
      a: "Absolutely. With Olive's fully customizable filters, the food scanner app lets you set dietary preferences and allergies. This personalization ensures that every recommendation, from ingredient filtering to healthier product suggestions, aligns perfectly with your family's unique needs." 
    },
    { 
      q: "Is my data secure when I use the Olive?", 
      a: "Yes, your privacy is our top priority. Olive's food scanner app employs robust security protocols to safeguard your personal information while delivering transparent and accurate nutritional insights, allowing you to rest easy with every scan." 
    },
    { 
      q: "When will the Android version of the Food Scanner App be available?", 
      a: "Olive is currently available on iOS, with plans to launch the Android version soon. We understand how crucial it is for every parent to access reliable nutritional data, and the food scanner app is constantly evolving to meet that need." 
    }
  ];

  return (
    <section className="faq section container" style={{maxWidth: '1000px', margin: '0 auto', paddingBottom: '120px'}}>
      
      <div className="faq-header text-center">
        <h2>Frequently Asked<br/>Questions by Parents</h2>
        <button className="btn apple-btn-dark">
          <svg style={{marginRight: '8px', fill: 'currentColor'}} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 384 512"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
          Download for iOS
        </button>
      </div>
      
      <div className="faq-list">
        {faqs.map((faq, idx) => (
          <details key={idx} className="faq-card">
            <summary className="faq-summary">
              {faq.q}
              <span className="faq-icon-wrapper">
                <span className="faq-icon-line h-line"></span>
                <span className="faq-icon-line v-line"></span>
              </span>
            </summary>
            <div className="faq-answer">
              <p>{faq.a}</p>
            </div>
          </details>
        ))}
      </div>

      <style>{`
        .faq-header {
           margin-bottom: 48px;
        }
        .faq-header h2 {
           font-size: 3rem;
           color: #1A2E05; /* Dark Green */
           line-height: 1.1;
           font-weight: 500;
           letter-spacing: -0.02em;
           margin-bottom: 24px;
        }
        .apple-btn-dark {
           background-color: #1A2E05;
           color: white;
           padding: 14px 28px;
           font-size: 15px;
           border-radius: 99px;
           font-weight: 600;
           display: inline-flex;
           align-items: center;
           border: none;
           cursor: pointer;
           transition: transform 0.2s;
        }
        .apple-btn-dark:hover {
           transform: scale(1.05);
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .faq-card {
          background-color: #F8F5EE; /* Beige/warm off-white */
          border-radius: 16px;
          padding: 24px 32px;
          border: 1px solid rgba(0,0,0,0.03);
          transition: background-color 0.2s;
        }

        .faq-summary {
          font-size: 1.15rem;
          font-weight: 500;
          color: #1A2E05; /* Dark Green */
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          list-style: none; /* Hide default arrow */
          outline: none;
        }
        
        .faq-summary::-webkit-details-marker {
          display: none;
        }

        .faq-icon-wrapper {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background-color: #1A2E05; /* Dark Green Circle */
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          flex-shrink: 0;
          margin-left: 16px;
        }

        .faq-icon-line {
          position: absolute;
          background-color: white;
          border-radius: 2px;
          transition: transform 0.3s ease;
        }
        .h-line {
          width: 12px;
          height: 2px;
        }
        .v-line {
          width: 2px;
          height: 12px;
        }

        /* When details is open, rotate the vertical line to overlap the horizontal one, making a minus sign */
        details[open] .v-line {
          transform: rotate(90deg);
        }

        .faq-answer {
          margin-top: 16px;
          color: #4A5D4A; /* Slightly softer green for body text */
          font-size: 1rem;
          line-height: 1.6;
        }

        .faq-answer p {
          margin: 0;
        }

        @media (max-width: 768px) {
          .faq-card {
            padding: 20px;
          }
          .faq-summary {
            font-size: 1.05rem;
          }
        }
      `}</style>
    </section>
  );
}
