import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import { getTheme, getLightTheme, getDarkTheme, getGradientStyle } from '../theme';

const MLEnvironment = () => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div style={{
      minHeight: '100vh',
      ...getGradientStyle(isDarkMode),
      padding: '32px',
      position: 'relative'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: getTheme(isDarkMode).buttonPrimary,
        padding: '12px 16px',
        borderRadius: '12px',
        width: 'fit-content',
        cursor: 'pointer',
        transition: 'all 0.3s',
        marginBottom: '32px'
      }}
      onClick={() => navigate('/')}
      onMouseOver={(e) => {
        e.currentTarget.style.background = getTheme(isDarkMode).buttonHover;
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.background = getTheme(isDarkMode).buttonPrimary;
        e.currentTarget.style.transform = 'translateY(0)';
      }}
      >
        <ArrowLeft size={20} style={{ color: getTheme(isDarkMode).textInverse }} /> 
        <span style={{ color: getTheme(isDarkMode).textInverse }}>Back</span>
      </div>

      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        style={{
          position: 'absolute',
          top: '32px',
          right: '32px',
          background: getTheme(isDarkMode).buttonPrimary,
          border: 'none',
          color: getTheme(isDarkMode).textInverse,
          padding: '12px 16px',
          borderRadius: '12px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'all 0.3s',
          fontWeight: '600'
        }}
        onMouseOver={(e) => {
          e.target.style.background = getTheme(isDarkMode).buttonHover;
          e.target.style.transform = 'scale(1.05)';
        }}
        onMouseOut={(e) => {
          e.target.style.background = getTheme(isDarkMode).buttonPrimary;
          e.target.style.transform = 'scale(1)';
        }}
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        position: 'absolute',
        inset: 0
      }}>
        <div style={{
          textAlign: 'center'
        }}>
          <h1 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            color: getTheme(isDarkMode).textInverse,
            marginBottom: '16px'
          }}>🧠 Machine Learning</h1>
          <p style={{
            color: getTheme(isDarkMode).textSecondary,
            fontSize: '18px'
          }}>ML training environment for Ages 12+</p>
          <p style={{
            fontSize: '14px',
            color: getTheme(isDarkMode).textSecondary,
            marginTop: '16px'
          }}>Coming in Phase 4...</p>
        </div>
      </div>
    </div>
  );
};

export default MLEnvironment;
