import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/home.css';

const HomePage = () => {
  return (
    <>
      <Header />
      <main className="home-container">
        <section className="hero">
          <h1>💸 Learn Money Skills While Having Fun!</h1>
          <p>Interactive quizzes, games, and lessons for youth aged 16-24.</p>
          <div className="hero-buttons">
            <a href="/quizzes"><button>Take a Quiz</button></a>
            <a href="/games"><button>Play a Game</button></a>
          </div>
        </section>

        <section className="features">
          <div className="feature-card">
            <h3>📚 Learn</h3>
            <p>Understand finance basics in a fun way.</p>
          </div>
          <div className="feature-card">
            <h3>🎮 Play</h3>
            <p>Engage with interactive games.</p>
          </div>
          <div className="feature-card">
            <h3>🏆 Track</h3>
            <p>Monitor your progress and earn badges.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
