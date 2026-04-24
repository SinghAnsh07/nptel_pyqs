import { useState, useEffect } from 'react';
import PracticeMode from './PracticeMode';
import TestMode from './TestMode';
import questionsData from './questions.json';
import './index.css';

function App() {
  const [mode, setMode] = useState('home'); // 'home', 'practice', 'test'
  const [questions, setQuestions] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    // Basic validation to remove empty questions if any
    const validQuestions = questionsData.filter(q => q.text && Object.keys(q.options).length > 0);
    setQuestions(validQuestions);
    
    // Extract unique categories
    const uniqueCats = ['All', ...new Set(validQuestions.map(q => q.category || 'Assignment'))];
    setCategories(uniqueCats);
  }, []);

  const getFilteredQuestions = () => {
    if (selectedCategory === 'All') return questions;
    return questions.filter(q => (q.category || 'Assignment') === selectedCategory);
  };

  const filteredQuestions = getFilteredQuestions();

  if (mode === 'practice') {
    return <PracticeMode questions={filteredQuestions} goHome={() => setMode('home')} />;
  }

  if (mode === 'test') {
    return <TestMode questions={filteredQuestions} goHome={() => setMode('home')} />;
  }

  return (
    <div className="glass-card fade-in">
      <h1 className="title">ESD 2025 Quiz</h1>
      <p className="subtitle">
        Interactive MCQ Application built from your NPTEL Assignment PDF.
      </p>

      {/* Category Selection */}
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Select Question Bank:</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`btn ${selectedCategory === cat ? '' : 'btn-outline'}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{filteredQuestions.length}</div>
          <div className="stat-label">Questions Available</div>
        </div>
        <div className="stat-card" style={{display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <div className="stat-label" style={{marginBottom: '0.5rem'}}>Selected Set</div>
          <div style={{fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--primary)'}}>{selectedCategory}</div>
        </div>
      </div>

      {selectedCategory === 'Quiz Questions' && (
        <div style={{marginTop: '2rem', textAlign: 'center'}}>
          <h2 style={{color: 'var(--success)'}}>Quiz Questions Mode Active</h2>
          <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>These are the newly added questions from the web source.</p>
        </div>
      )}

      <div className="btn-container" style={{ marginTop: '2rem' }}>
        <button className="btn" onClick={() => setMode('practice')} disabled={filteredQuestions.length === 0}>
          Start Practice (1-by-1)
        </button>
        <button className="btn btn-outline" onClick={() => setMode('test')} disabled={filteredQuestions.length === 0}>
          Take Full Test
        </button>
      </div>
    </div>
  );
}

export default App;
