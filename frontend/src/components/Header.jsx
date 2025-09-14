import React, { useEffect, useState } from 'react';
import '../styles/header.css';

const Header = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark/light class to body
  useEffect(() => {
    document.body.className = darkMode ? 'dark-mode' : 'light-mode';
  }, [darkMode]);

  return (
    <header className="header">
      <div className="logo">💰MoneyBuzz</div>
      <nav className="nav-links">
        <a href="/">Home</a>
        <a href="/quizzes">Quizzes</a>
        <a href="/games">Games</a>
        <a href="/login" className="cta-button">Login</a>
        <button 
          className="mode-toggle" 
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </nav>
    </header>
  );
};

export default Header;
