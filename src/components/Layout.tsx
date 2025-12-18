import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';

export default function Layout() {
  const location = useLocation();

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <TrendingUp size={32} />
            <span>Crypto Forecast Analyzer</span>
          </div>
          <nav className="nav">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Dashboard
            </Link>
            <Link 
              to="/analysis" 
              className={`nav-link ${location.pathname === '/analysis' ? 'active' : ''}`}
            >
              Analysis
            </Link>
            <Link 
              to="/settings" 
              className={`nav-link ${location.pathname === '/settings' ? 'active' : ''}`}
            >
              Settings
            </Link>
          </nav>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <p>© 2024 Crypto Forecast Analyzer. Powered by AI.</p>
      </footer>
    </div>
  );
}