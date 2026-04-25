export default function Pricing() {
  return (
    <section id="pricing" className="pricing section container">
      <div className="text-center mb-6">
        <h2>Healthy Choices. Honest Pricing.</h2>
      </div>
      <div className="pricing-grid">
        <div className="pricing-card">
          <h3>Monthly</h3>
          <div className="pricing-amount"><strong>$14.99</strong>/monthly</div>
          <ul className="pricing-features">
            <li>✓ Unlimited Scans</li>
            <li>✓ Unlimited Database Searches</li>
            <li>✓ Comprehensive Lab-Testing Data</li>
          </ul>
          <button className="btn btn-outline" style={{ width: '100%', marginTop: 'auto' }}>Subscribe</button>
        </div>

        <div className="pricing-card dark-card">
          <div className="badge">Best Value</div>
          <h3>Yearly</h3>
          <div className="pricing-amount"><strong>$69.99</strong> <span className="strikethrough">$179.88</span> /yearly</div>
          <ul className="pricing-features">
            <li>✓ Everything in monthly plan</li>
            <li>✓ Get 7 months free</li>
            <li>✓ 60% Savings</li>
          </ul>
          <button className="btn btn-primary" style={{ width: '100%', marginTop: 'auto', backgroundColor: '#A7C957', color: '#1A2E05' }}>Subscribe</button>
        </div>
      </div>

      <style>{`
        .pricing h2 {
          font-size: 2.5rem;
          margin-bottom: 16px;
        }
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
          max-width: 800px;
          margin: 0 auto;
        }
        .pricing-card {
          background-color: var(--bg-secondary);
          border-radius: 32px;
          padding: 48px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05);
          position: relative;
        }
        .dark-card {
          background-color: var(--bg-dark);
          color: white;
        }
        .dark-card h3 {
          color: white;
        }
        .badge {
          position: absolute;
          top: -16px;
          right: 32px;
          background-color: var(--accent-green);
          color: var(--text-heading);
          padding: 8px 16px;
          border-radius: 999px;
          font-weight: 700;
          font-size: 14px;
        }
        .pricing-card h3 {
          font-size: 2rem;
          margin-bottom: 32px;
        }
        .pricing-features {
          margin-bottom: 48px;
        }
        .pricing-features li {
          margin-bottom: 16px;
          font-size: 1.125rem;
          font-weight: 500;
        }
        .pricing-amount {
          font-size: 1.25rem;
          margin-bottom: 24px;
        }
        .pricing-amount strong {
          font-size: 2rem;
          font-weight: 700;
        }
        .strikethrough {
          text-decoration: line-through;
          opacity: 0.6;
          font-weight: 400;
          font-size: 1.25rem;
          margin-left: 8px;
        }
        @media (max-width: 768px) {
          .pricing-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
