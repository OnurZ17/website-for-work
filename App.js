import React, { useState } from 'react';
import './App.css';

const ValentinePage = () => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ top: '50%', left: '60%' });

  // Function to move the "No" button randomly
  const moveNoButton = () => {
    const randomTop = Math.floor(Math.random() * 80) + 10; // Stay within 10-90% of screen
    const randomLeft = Math.floor(Math.random() * 80) + 10;
    setNoButtonPos({ top: `${randomTop}%`, left: `${randomLeft}%` });
  };

  if (showSuccess) {
    return (
      <div className="container">
        <img 
          src="path-to-your-celebration-photo.jpg" 
          alt="Us together" 
          className="main-photo" 
        />
        <h1>Yay! Thank you! ❤️</h1>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="photo-grid">
        {/* Replace these URLs with your actual image paths */}
        <img src="photo1.jpg" alt="Memory 1" className="main-photo" />
      </div>

      <h1>Will you be my Valentine?</h1>

      <div className="button-group">
        <button 
          className="yes-button" 
          onClick={() => setShowSuccess(true)}
        >
          Yes
        </button>

        <button
          className="no-button"
          onMouseEnter={moveNoButton}
          style={{ 
            position: 'absolute', 
            top: noButtonPos.top, 
            left: noButtonPos.left,
            transition: 'all 0.2s ease'
          }}
        >
          No
        </button>
      </div>
    </div>
  );
};

export default ValentinePage;