import { useState, useEffect } from 'react';

const PracticeMode = ({ questions, goHome }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState([...questions]);
  const [isShuffled, setIsShuffled] = useState(false);

  useEffect(() => {
    if (isShuffled) {
      setShuffledQuestions([...questions].sort(() => Math.random() - 0.5));
    } else {
      setShuffledQuestions([...questions]);
    }
    setCurrentIdx(0);
    resetState();
  }, [isShuffled, questions]);

  const resetState = () => {
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const handleOptionClick = (key) => {
    if (isAnswered) return;
    
    setSelectedOption(key);
    setIsAnswered(true);
    
    if (key === shuffledQuestions[currentIdx].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < shuffledQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      resetState();
    } else {
      alert(`Practice complete! You got ${score} out of ${shuffledQuestions.length} correct.`);
      goHome();
    }
  };

  const question = shuffledQuestions[currentIdx];
  const isCorrect = selectedOption === question?.correctAnswer;

  if (!question) return <div>Loading...</div>;

  return (
    <div className="glass-card fade-in">
      <div className="top-bar">
        <button className="btn btn-outline" onClick={goHome}>
          &larr; Back
        </button>
        <div>Question {currentIdx + 1} of {shuffledQuestions.length}</div>
        <div className="toggle-container">
          <label className="stat-label">Shuffle</label>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={isShuffled} 
              onChange={() => setIsShuffled(!isShuffled)} 
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      <div className="question-text">
        {question.text}
      </div>

      <div className="options-container">
        {Object.entries(question.options).map(([key, value]) => {
          let btnClass = "option-btn";
          if (isAnswered) {
            if (key === question.correctAnswer) btnClass += " correct";
            else if (key === selectedOption) btnClass += " incorrect";
          } else if (key === selectedOption) {
            btnClass += " selected";
          }

          return (
            <button 
              key={key} 
              className={btnClass}
              onClick={() => handleOptionClick(key)}
              disabled={isAnswered}
            >
              <span style={{fontWeight: 'bold', marginRight: '10px'}}>{key}.</span> {value}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className={`feedback-container ${isCorrect ? 'correct' : 'incorrect'}`}>
          <div className="solution-title">
            {isCorrect ? (
              <span className="correct-text">✓ Correct!</span>
            ) : (
              <span className="incorrect-text">✗ Incorrect. The correct answer is {question.correctAnswer}.</span>
            )}
          </div>
          {question.solution && (
            <div className="solution-text">
              <strong>Solution:</strong> {question.solution}
            </div>
          )}
        </div>
      )}

      {isAnswered && (
        <div className="actions-container fade-in">
          <button className="btn" onClick={handleNext}>
            {currentIdx < shuffledQuestions.length - 1 ? 'Next Question' : 'Finish'} &rarr;
          </button>
        </div>
      )}
    </div>
  );
};

export default PracticeMode;
