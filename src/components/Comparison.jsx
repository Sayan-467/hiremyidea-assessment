import React from 'react';

export default function Comparison() {
  const features = [
    { name: "Detailed Product Breakdown", olive: true, comp1: true, comp2: true },
    { name: "Comprehensive Water Data", olive: true, comp1: false, comp2: false },
    { name: "Seed Oil Free Dining Map", olive: true, comp1: false, comp2: false },
    { name: "Seed Oil Flagging", olive: true, comp1: false, comp2: true },
    { name: "Certified Lab-Testing Data", olive: true, comp1: false, comp2: false },
  ];

  return (
    <section className="comparison-section container">
      <div className="comparison-card">
        <div className="comp-header text-center">
          <h2>Olive Food Scanner App<br/>vs. The Rest</h2>
          <button className="btn apple-btn-white mt-4">
            <svg style={{marginRight: '8px', fill: 'currentColor'}} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 384 512"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
            Download for iOS
          </button>
        </div>

        <div className="table-wrapper">
          <div className="comp-grid table-header">
            <div className="grid-cell feature-cell"></div>
            <div className="grid-cell icon-cell">
               <div className="app-icon olive-icon">🥑</div>
            </div>
            <div className="grid-cell icon-cell">
               <div className="app-icon comp-icon">🥕</div>
            </div>
            <div className="grid-cell icon-cell">
               <div className="app-icon comp-icon" style={{background: 'transparent', border:'2px solid white', color:'white', fontWeight:'bold', fontSize:'18px'}}>B</div>
            </div>
          </div>
          
          <div className="comp-body">
            {features.map((item, index) => (
               <div className="comp-grid comp-row" key={index}>
                 <div className="grid-cell feature-cell">{item.name}</div>
                 <div className="grid-cell icon-cell">
                   {item.olive ? <span className="check-mark">✓</span> : <span className="x-mark">×</span>}
                 </div>
                 <div className="grid-cell icon-cell">
                   {item.comp1 ? <span className="check-mark">✓</span> : <span className="x-mark">×</span>}
                 </div>
                 <div className="grid-cell icon-cell">
                   {item.comp2 ? <span className="check-mark">✓</span> : <span className="x-mark">×</span>}
                 </div>
               </div>
            ))}
          </div>

        </div>
      </div>

      <style>{`
        .comparison-section {
          padding-top: 60px;
          padding-bottom: 120px;
        }
        .comparison-card {
          background-color: #3D5A3E; /* Dark Green */
          border-radius: 40px;
          padding: 80px 40px;
          color: white;
          box-shadow: 0 20px 40px rgba(0,0,0,0.05);
        }
        .comp-header h2 {
          font-size: 3rem;
          color: white;
          line-height: 1.2;
          font-weight: 500;
          letter-spacing: -0.02em;
          margin-bottom: 30px;
        }
        .mt-4 { margin-top: 16px; }
        
        .apple-btn-white {
          background-color: white;
          color: #1A2E05;
          padding: 12px 28px;
          font-size: 14px;
          border-radius: 99px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          margin-bottom: 60px;
        }

        .table-wrapper {
          max-width: 900px;
          margin: 0 auto;
        }
        .comp-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          align-items: center;
          padding: 24px 0;
        }
        .table-header {
          padding-bottom: 30px;
        }
        .comp-row {
          border-top: 1px solid rgba(255, 255, 255, 0.15); /* Subtle divider */
          transition: background-color 0.2s;
        }
        .comp-row:hover {
          background-color: rgba(255, 255, 255, 0.03);
          border-radius: 12px;
        }
        
        .grid-cell {
          text-align: center;
        }
        .feature-cell {
          text-align: left;
          font-size: 1.05rem;
          font-weight: 500;
          color: white;
          padding-left: 20px;
        }
        
        .app-icon {
          width: 48px;
          height: 48px;
          margin: 0 auto;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
        }
        .olive-icon { background-color: #31442c; box-shadow: inset 0 0 10px rgba(0,0,0,0.5); }
        .comp-icon { background-color: transparent; }

        .check-mark {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background-color: #A7C957; /* Light Olive Green */
          color: #1A2E05;
          border-radius: 50%;
          font-weight: bold;
          font-size: 16px;
        }
        .x-mark {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #E63946; /* Red */
          font-weight: bold;
          font-size: 28px;
          line-height: 1;
        }

        @media (max-width: 768px) {
          .comparison-card { padding: 40px 20px; }
          .comp-header h2 { font-size: 2rem; }
          .comp-grid { grid-template-columns: 100px 1fr 1fr 1fr; }
          .feature-cell { font-size: 0.85rem; padding-left: 5px; }
          .app-icon { width: 32px; height: 32px; font-size: 18px; }
          .check-mark { width: 24px; height: 24px; font-size: 12px; }
          .x-mark { font-size: 20px; }
        }
      `}</style>
    </section>
  );
}
