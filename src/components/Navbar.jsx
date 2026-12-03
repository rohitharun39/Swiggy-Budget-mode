import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <style>{`
        .navbar { background: var(--cream); border-bottom: 1px solid rgba(0,0,0,0.05); position: sticky; top: 0; z-index: 1000; height: 80px; display: flex; align-items: center; }
        .nav-inner { display: flex; justify-content: space-between; align-items: center; width: 100%; }
        .logo { font-size: 24px; font-weight: 900; letter-spacing: -1px; }
        .nav-links { display: flex; gap: 24px; }
        .nav-links a { font-size: 14px; font-weight: 700; }
        .nav-icons { display: flex; gap: 20px; align-items: center; }
        .cart-count { background: var(--dark); color: var(--white); font-size: 10px; padding: 2px 6px; border-radius: 10px; margin-left: 4px; }
        .menu-toggle { display: none; background: none; border: none; font-size: 24px; cursor: pointer; }

        @media (max-width: 1024px) {
          .nav-links { display: none; }
          .menu-toggle { display: block; }
          .nav-links.mobile-active { display: flex; position: absolute; top: 80px; left: 0; width: 100%; background: var(--cream); flex-direction: column; padding: 40px; border-bottom: 1px solid #ddd; }
        }
      `}</style>
      <div className="container nav-inner">
        <Link to="/" className="logo">PACELINE</Link>
        <div className={`nav-links ${isOpen ? 'mobile-active' : ''}`}>
          {['Men', 'Women', 'Footwear', 'Apparel', 'Brands', 'Sale'].map(item => (
            <Link key={item} to="#" onClick={() => setIsOpen(false)}>{item}</Link>
          ))}
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
        </div>
        <div className="nav-icons">
          <button aria-label="Search">🔍</button>
          <button aria-label="Account">👤</button>
          <button aria-label="Cart">👜<span className="cart-count">0</span></button>
          <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>{isOpen ? '✕' : '☰'}</button>
        </div>
      </div>
    </nav>
  );
}
