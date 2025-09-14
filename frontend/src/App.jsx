import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import InteractiveQuizzesPage from './pages/InteractiveQuizzesPage';
import InteractiveGamesPage from './pages/InteractiveGamesPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/quizzes" element={<InteractiveQuizzesPage />} />
        <Route path="/games" element={<InteractiveGamesPage />} />
      </Routes>
    </Router>
  );
}

export default App;
