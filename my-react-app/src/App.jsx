import React, { useState } from 'react';
import './App.css';

const ValentinePage = () => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ top: 'auto', left: 'auto' });
  const [hasMoved, setHasMoved] = useState(false);

  const moveNoButton = () => {
    // When hovered, we switch to absolute positioning and move it randomly
    const randomTop = Math.floor(Math.random() * 70) + 15; 
    const randomLeft = Math.floor(Math.random() * 70) + 15;
    setNoButtonPos({ top: `${randomTop}%`, left: `${randomLeft}%` });
    if (!hasMoved) setHasMoved(true);
  };

  if (showSuccess) {
    return (
      <div className="container success-view">
        <button 
          className="btn back-button" 
          onClick={() => {
            setShowSuccess(false);
            setHasMoved(false); // Resets the "No" button position
          }}
        >
          ← Back
        </button>
        <img src="kissing.jpeg" alt="Success" className="main-photo" />
        <h1>Yay! Thank you baby! ❤️</h1>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="content-card">
        <div className="photo-grid">
          <img src="/photo1.jpeg" alt="Memory 1" className="grid-photo" />
          <img src="/photo2.jpeg" alt="Memory 2" className="grid-photo" />
          <img src="/photo3.jpeg" alt="Memory 3" className="grid-photo" />
          <img src="/photo4.jpeg" alt="Memory 4" className="grid-photo" />
        </div>
        
        <h1>Hi Ola! <br /> Will you be my Valentine? ❤️</h1>

        {/* --- ADD THIS SECTION BACK --- */}
        <div className="button-group">
          <button 
            className="btn yes-button" 
            onClick={() => setShowSuccess(true)}
          >
            Yes
          </button>

          <div className="no-button-wrapper">
            <button
              className="btn no-button"
              onMouseEnter={moveNoButton}
              style={{
                position: hasMoved ? 'fixed' : 'absolute',
                top: hasMoved ? noButtonPos.top : '50%',
                left: hasMoved ? noButtonPos.left : '50%',
                transform: hasMoved ? 'none' : 'translate(-50%, -50%)',
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                zIndex: 10
              }}
            >
              No
            </button>
          </div>
        </div>
        {/* ---------------------------- */}

      </div>
    </div>
  );
};

export default ValentinePage;