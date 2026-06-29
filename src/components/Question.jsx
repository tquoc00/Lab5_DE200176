import React from 'react';

function Question({ question, selectedAnswer, onSelectAnswer }) {
  const { question: questionText, answers, correctAnswer } = question;

  return (
    <div className="mb-4">
      <h5 className="fw-bold mb-3">{questionText}</h5>
      <div className="d-flex flex-column gap-2">
        {answers.map((answer, index) => {
          const isSelected = selectedAnswer === answer;
          return (
            <button
              key={index}
              type="button"
              className={`btn text-start p-3 border ${
                isSelected ? 'btn-primary' : 'btn-light'
              }`}
              onClick={() => onSelectAnswer(answer)}
            >
              {answer}
            </button>
          );
        })}
      </div>
      
      {selectedAnswer && (
        <div className={`mt-3 alert ${selectedAnswer === correctAnswer ? 'alert-success' : 'alert-danger'}`}>
          {selectedAnswer === correctAnswer ? (
            <strong>Chính xác!</strong>
          ) : (
            <span>
              <strong>Sai rồi!</strong> Đáp án đúng là: <strong>{correctAnswer}</strong>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default Question;
