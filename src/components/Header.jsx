import Link from 'next/link';

export default function Header() {
  return (
    <header className="header container">
      <div className="header-inner d-flex align-center justify-between">
        <Link href="/" className="logo d-flex align-center">
          {/* Using text logo to mimic the image for now, styling it green */}
          <span style={{ fontSize: '28px', fontWeight: '800', color: '#8CB33F', letterSpacing: '-1px' }}>
            <span style={{color: '#8CB33F'}}>Ó</span>live
          </span>
        </Link>
        <nav className="nav-links d-flex align-center">
          <Link href="#solutions">Solutions <span className="chevron">⌄</span></Link>
          <Link href="#features">Features</Link>
          <Link href="#pricing">Pricing</Link>
          <Link href="#blog">Blog <span className="chevron">⌄</span></Link>
          <Link href="#restaurants">Restaurants</Link>
          <Link href="#food">Food <span className="chevron">⌄</span></Link>
        </nav>
        <div className="nav-actions d-flex align-center">
          <Link href="/sign-in" className="login-link">Sign in</Link>
          <button className="btn btn-primary get-olive-btn">Get Olive ➔</button>
        </div>
      </div>

      <style>{`
        .header {
          padding-top: 1.5rem;
          padding-bottom: 1rem;
          position: sticky;
          top: 0;
          background-color: var(--bg-primary);
          z-index: 100;
        }
        .header-inner {
          padding: 0;
        }
        .nav-links {
          gap: 2rem;
        }
        .nav-links a {
          font-weight: 500;
          font-size: 15px;
          color: var(--text-heading);
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .chevron {
          font-size: 18px;
          margin-top: -4px;
        }
        .nav-links a:hover {
          color: var(--accent-green);
        }
        .nav-actions {
          gap: 1.5rem;
        }
        .login-link {
          font-weight: 500;
          font-size: 15px;
          color: var(--text-heading);
        }
        .get-olive-btn {
          background-color: #1A2E05; /* Very dark green */
          color: white;
          border-radius: 9999px;
          padding: 10px 24px;
          font-size: 15px;
        }
        @media (max-width: 992px) {
          .nav-links {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
