import { useState } from 'react';
import './Sidebar.css';

const Sidebar = ({ categories, activeCategory, onSelectCategory }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleSelect = (category) => {
    onSelectCategory(category);
    setIsOpen(false); // Close menu on mobile after selection
  };

  return (
    <>
      <div className="mobile-nav-bar">
        <button className="menu-toggle" onClick={toggleMenu}>
          {isOpen ? '✕' : '☰'}
        </button>
        <h2 className="mobile-active-category">{activeCategory}</h2>
      </div>

      {/* Overlay to close menu when clicking outside */}
      {isOpen && <div className="sidebar-overlay" onClick={toggleMenu}></div>}

      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Topics</h2>
        </div>
        <ul className="category-list">
          {categories.map((category, index) => (
            <li 
              key={index} 
              className={`category-item ${activeCategory === category ? 'active' : ''}`}
              onClick={() => handleSelect(category)}
            >
              {category}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
