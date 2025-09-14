import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/quizzes.css';

const quizData = [
  {
    id: 1,
    title: "Budget Basics",
    questions: [
      {
        question: "Which of these is a fixed expense?",
        options: ["Rent", "Eating out", "Movies", "Travel"],
        answer: "Rent"
      },
      {
        question: "What is the 50/30/20 rule?",
        options: [
          "50% savings, 30% wants, 20% needs",
          "50% needs, 30% wants, 20% savings",
          "50% wants, 30% needs, 20% savings",
          "50% savings, 50% wants, 0% needs"
        ],
        answer: "50% needs, 30% wants, 20% savings"
      }
    ]
  }
];

const InteractiveQuizzesPage = () => {
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const startQuiz = (quiz) => {
    setCurrentQuiz(quiz);
    setCurrentQIndex(0);
    setScore(0);
    setShowResult(false);
  };

  const handleAnswer = (selected) => {
    if (selected === currentQuiz.questions[currentQIndex].answer) {
      setScore(score + 1);
    }

    if (currentQIndex + 1 < currentQuiz.questions.length) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuiz(null);
    setCurrentQIndex(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <>
      <Header />
      <main className="quizzes-container">
        {!currentQuiz && (
          <>
            <h2>🎯 Choose a Quiz</h2>
            <div className="quiz-cards">
              {quizData.map((quiz) => (
                <div key={quiz.id} className="quiz-card">
                  <h3>{quiz.title}</h3>
                  <button onClick={() => startQuiz(quiz)}>Start Quiz</button>
                </div>
              ))}
            </div>
          </>
        )}

        {currentQuiz && !showResult && (
          <div className="quiz-question">
            <h3>{currentQuiz.questions[currentQIndex].question}</h3>
            <div className="options">
              {currentQuiz.questions[currentQIndex].options.map((option, idx) => (
                <button key={idx} onClick={() => handleAnswer(option)}>
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        {showResult && (
          <div className="quiz-result">
            <h2>🎉 Quiz Completed!</h2>
            <p>Your Score: {score} / {currentQuiz.questions.length}</p>
            <button onClick={resetQuiz}>Back to Quizzes</button>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default InteractiveQuizzesPage;
