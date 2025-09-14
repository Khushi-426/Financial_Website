import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/games.css';

const InteractiveGamesPage = () => {
  const [budget, setBudget] = useState(0);
  const [expenses, setExpenses] = useState({ rent: 0, food: 0, fun: 0 });
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const total = expenses.rent + expenses.food + expenses.fun;
    setResult(total <= budget ? "✅ Within Budget!" : "❌ Over Budget!");
  };

  return (
    <>
      <Header />
      <main className="games-container">
        <h2>🎮 Budget Simulator</h2>
        <div className="game-card">
          <label>Monthly Budget: ₹</label>
          <input type="number" value={budget} onChange={(e) => setBudget(Number(e.target.value))} />

          <label>Rent: ₹</label>
          <input type="number" value={expenses.rent} onChange={(e) => setExpenses({ ...expenses, rent: Number(e.target.value) })} />

          <label>Food: ₹</label>
          <input type="number" value={expenses.food} onChange={(e) => setExpenses({ ...expenses, food: Number(e.target.value) })} />

          <label>Fun: ₹</label>
          <input type="number" value={expenses.fun} onChange={(e) => setExpenses({ ...expenses, fun: Number(e.target.value) })} />

          <button onClick={handleCalculate}>Check Budget</button>

          {result && <h3>{result}</h3>}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default InteractiveGamesPage;
