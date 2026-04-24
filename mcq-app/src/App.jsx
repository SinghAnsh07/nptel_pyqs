import { useState, useEffect } from 'react';
import PracticeMode from './PracticeMode';
import TestMode from './TestMode';
import questionsData from './questions.json';
import './index.css';

function App() {
  const [mode, setMode] = useState('home'); // 'home', 'practice', 'test'
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    // Basic validation to remove empty questions if any
    const validQuestions = questionsData.filter(q => q.text && Object.keys(q.options).length > 0);
    setQuestions(validQuestions);
  }, []);

  if (mode === 'practice') {
    return <PracticeMode questions={questions} goHome={() => setMode('home')} />;
  }

  if (mode === 'test') {
    return <TestMode questions={questions} goHome={() => setMode('home')} />;
  }

  return (
    <div className="glass-card fade-in">
      <h1 className="title">ESD 2025 Quiz</h1>
      <p className="subtitle">
        Interactive MCQ Application built from your NPTEL Assignment PDF.
      </p>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{questions.length}</div>
          <div className="stat-label">Total Questions</div>
        </div>
      </div>

      <div className="btn-container" style={{ marginTop: '2rem' }}>
        <button className="btn" onClick={() => setMode('practice')}>
          Start Practice (1-by-1)
        </button>
        <button className="btn btn-outline" onClick={() => setMode('test')}>
          Take Full Test
        </button>
      </div>
    </div>
  );
}

export default App;
