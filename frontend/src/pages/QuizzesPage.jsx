import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/quizzes.css';

const quizzes = [
  { id: 1, title: "Budget Basics", difficulty: "Beginner", points: 50 },
  { id: 2, title: "Investing 101", difficulty: "Intermediate", points: 80 },
  { id: 3, title: "Cryptocurrency", difficulty: "Advanced", points: 100 },
  { id: 4, title: "Smart Spending", difficulty: "Beginner", points: 60 },
];

const QuizzesPage = () => {
  return (
    <>
      <Header />
      <main className="quizzes-container">
        <h2>🎯 Choose a Quiz</h2>
        <div className="quiz-cards">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="quiz-card">
              <h3>{quiz.title}</h3>
              <p>Difficulty: <strong>{quiz.difficulty}</strong></p>
              <p>Points: {quiz.points}</p>
              <button>Start Quiz</button>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default QuizzesPage;
