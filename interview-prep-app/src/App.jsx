import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Flashcard from './Flashcard';
import { interviewData } from './data';
import './App.css';

function App() {
  const categories = interviewData.map(data => data.category);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const currentQuestions = interviewData.find(data => data.category === activeCategory)?.questions || [];

  return (
    <div className="app-container">
      <div className="main-layout">
        <Sidebar 
          categories={categories} 
          activeCategory={activeCategory} 
          onSelectCategory={setActiveCategory} 
        />
        
        <div className="content-area">
          <header className="header">
            <div className="header-top">
              <h1>Interview Prep</h1>
              <button className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
                {theme === 'light' ? '🌙' : '☀️'}
              </button>
            </div>
            <p>Master your technical interview with these interactive flashcards.</p>
          </header>
          
          <div className="cards-grid">
            {currentQuestions.map((item, index) => (
              <Flashcard 
                key={`${activeCategory}-${index}`} 
                question={item.question} 
                answer={item.answer} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
