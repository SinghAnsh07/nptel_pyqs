import { useState, useEffect } from 'react';

const TestMode = ({ questions, goHome }) => {
  const [answers, setAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState([...questions]);
  const [isShuffled, setIsShuffled] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (isShuffled) {
      setShuffledQuestions([...questions].sort(() => Math.random() - 0.5));
    } else {
      setShuffledQuestions([...questions]);
    }
    setAnswers({});
    setIsSubmitted(false);
  }, [isShuffled, questions]);

  const handleOptionSelect = (qIdx, optionKey) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [qIdx]: optionKey }));
  };

  const handleSubmit = () => {
    if (!window.confirm("Are you sure you want to submit the test?")) return;
    
    let calculatedScore = 0;
    shuffledQuestions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) {
        calculatedScore++;
      }
    });
    setScore(calculatedScore);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="glass-card fade-in">
      <div className="top-bar">
        <button className="btn btn-outline" onClick={goHome}>
          &larr; Back
        </button>
        <div className="title" style={{fontSize: '1.5rem', marginBottom: 0}}>Full Test</div>
        <div className="toggle-container">
          <label className="stat-label">Shuffle</label>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={isShuffled} 
              onChange={() => setIsShuffled(!isShuffled)} 
              disabled={isSubmitted}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      {isSubmitted && (
        <div className="stats-grid" style={{marginBottom: '2rem'}}>
          <div className="stat-card">
            <div className="stat-value">{score}</div>
            <div className="stat-label">Correct Answers</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{shuffledQuestions.length - score}</div>
            <div className="stat-label">Incorrect/Unanswered</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{Math.round((score / shuffledQuestions.length) * 100)}%</div>
            <div className="stat-label">Score</div>
          </div>
        </div>
      )}

      {shuffledQuestions.map((q, idx) => {
        const userAnswer = answers[idx];
        const isCorrect = userAnswer === q.correctAnswer;
        
        return (
          <div key={idx} style={{marginBottom: '3rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
            <div className="question-text">
              {idx + 1}. {q.text}
            </div>
            <div className="options-container">
              {Object.entries(q.options).map(([key, value]) => {
                let btnClass = "option-btn";
                if (isSubmitted) {
                  if (key === q.correctAnswer) btnClass += " correct";
                  else if (key === userAnswer) btnClass += " incorrect";
                } else if (key === userAnswer) {
                  btnClass += " selected";
                }

                return (
                  <button 
                    key={key} 
                    className={btnClass}
                    onClick={() => handleOptionSelect(idx, key)}
                    disabled={isSubmitted}
                  >
                    <span style={{fontWeight: 'bold', marginRight: '10px'}}>{key}.</span> {value}
                  </button>
                );
              })}
            </div>
            
            {isSubmitted && (
              <div className={`feedback-container ${isCorrect ? 'correct' : 'incorrect'}`} style={{marginTop: '1rem'}}>
                <div className="solution-title">
                  {isCorrect ? (
                    <span className="correct-text">✓ Correct</span>
                  ) : (
                    <span className="incorrect-text">
                      {userAnswer ? '✗ Incorrect' : '✗ Unanswered'}. The correct answer is {q.correctAnswer}.
                    </span>
                  )}
                </div>
                {q.solution && (
                  <div className="solution-text" style={{marginTop: '0.5rem'}}>
                    <strong>Solution:</strong> {q.solution}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {!isSubmitted && (
        <div className="actions-container">
          <button className="btn" style={{width: '100%', padding: '1rem', fontSize: '1.2rem'}} onClick={handleSubmit}>
            Submit Test
          </button>
        </div>
      )}
    </div>
  );
};

export default TestMode;
