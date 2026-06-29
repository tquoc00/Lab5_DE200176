import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { quizData } from '../data/quizData';
import Question from '../components/Question';

function QuizList() {
  const [answers, setAnswers] = useState({});

  const handleSelectAnswer = (qIndex, answer) => {
    setAnswers(prev => ({
      ...prev,
      [qIndex]: answer
    }));
  };

  return (
    <Container className="my-3">
      {/* Red heading consistent with the style seen in the sample images */}
      <h1 className="red-heading">Quiz Online</h1>
      
      <div className="d-flex flex-column gap-4 mt-4 mb-4">
        {quizData.map((q, index) => (
          <div key={index} className="p-4 border rounded bg-white">
            <Question 
              question={{ id: index + 1, ...q }}
              selectedAnswer={answers[index] || ''}
              onSelectAnswer={(answer) => handleSelectAnswer(index, answer)}
            />
          </div>
        ))}
      </div>

      {/* Required Link elements to respective pages */}
      <div className="mt-4 pt-3 border-top text-muted" style={{ fontSize: '0.9rem' }}>
        <span>Quick Links: </span>
        <Link to="/" className="me-2 text-decoration-none">Home</Link> | 
        <Link to="/about" className="me-2 text-decoration-none ms-2">About</Link> | 
        <Link to="/news" className="me-2 text-decoration-none ms-2">News</Link> | 
        <Link to="/quiz" className="me-2 text-decoration-none ms-2">Quiz</Link> | 
        <Link to="/contact" className="me-2 text-decoration-none ms-2">Contact</Link>
      </div>
    </Container>
  );
}

export default QuizList;
