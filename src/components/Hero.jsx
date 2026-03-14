import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const words = ['Detect Diseases Early', 'Increase Crop Yield', 'Save Your Harvest'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const currentFullWord = words[currentWordIndex];
      
      if (!isDeleting) {
        setCurrentText(currentFullWord.substring(0, currentText.length + 1));
        setTypingSpeed(150);
      } else {
        setCurrentText(currentFullWord.substring(0, currentText.length - 1));
        setTypingSpeed(50);
      }

      if (!isDeleting && currentText === currentFullWord) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed, words]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-background"></div>
      
      <div className="hero-content">
        <div className="hero-badge">
          <span className="sparkle">✨</span> Powered by Advanced AI
        </div>
        
        <h1 className="hero-title">
          Empowering Farmers to <br />
          <span className="typewriter-text">{currentText}</span>
        </h1>
        
        <p className="hero-subtitle">
          Instantly diagnose crop diseases with our AI-driven visual scanner. 
          Upload a photo of your plant leaf and get immediate treatment recommendations.
        </p>
        
        <div className="hero-actions">
          <a href="#scanner" className="btn-primary">Start Scanning Now</a>
          <a href="#supported" className="btn-secondary">View Supported Crops</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
