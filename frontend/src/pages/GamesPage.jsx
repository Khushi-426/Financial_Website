import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/games.css';

const games = [
  { id: 1, title: "Budget Simulator", description: "Plan your monthly budget smartly." },
  { id: 2, title: "Investment Challenge", description: "Invest in stocks and earn points." },
  { id: 3, title: "Savings Race", description: "Reach savings goals before time runs out." },
  { id: 4, title: "Credit Quiz", description: "Test your credit knowledge in fun challenges." },
];

const GamesPage = () => {
  return (
    <>
      <Header />
      <main className="games-container">
        <h2>🎮 Play a Game</h2>
        <div className="game-cards">
          {games.map((game) => (
            <div key={game.id} className="game-card">
              <h3>{game.title}</h3>
              <p>{game.description}</p>
              <button>Play Now</button>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default GamesPage;
