import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, Sparkles, Rocket, Play, Settings, User, Award, Star, Zap, Heart, BookOpen, LogOut, Moon, Sun } from 'lucide-react';
import AuthModal from './AuthModal';
import { getTheme, getLightTheme, getDarkTheme, getGradientStyle } from '../theme';

const SelectionScreen = ({ isAuthenticated = false, onAuthenticated = () => {}, onLogout = () => {} }) => {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);
  const [particles, setParticles] = useState([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 20,
      size: 2 + Math.random() * 4
    }));
    setParticles(newParticles);

    // Check if user is already authenticated
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('user');
    if (token && user) {
      setUserInfo(JSON.parse(user));
    }
  }, [isAuthenticated]);

  // Track mouse movement for parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const environments = [
    {
      id: 'junior-blocks',
      category: 'Block Coding',
      title: 'Junior Blocks',
      description: 'Code by stacking puzzle-shaped blocks - perfect for beginners!',
      age: 'Ages 4+',
      badge: 'Beta',
      icon: '🧩',
      gradient: 'from-yellow-400 via-orange-500 to-red-500',
      shadowColor: 'shadow-orange-500/50',
      route: '/junior-blocks',
      features: ['Drag & Drop', 'Visual Coding', 'Animations'],
      emoji: '✨',
      color: '#f59e0b'
    },
    {
      id: 'blocks',
      category: 'Block Coding',
      title: 'Blocks',
      description: 'Advanced block programming with variables, operators, and logic',
      age: 'Ages 7+',
      badge: null,
      icon: '🎮',
      gradient: 'from-purple-500 via-pink-500 to-red-500',
      shadowColor: 'shadow-purple-500/50',
      route: '/blocks',
      features: ['Variables', 'Operators', 'Multiple Sprites'],
      emoji: '🎯',
      color: '#a855f7'
    },
    {
      id: 'py-editor',
      category: 'Python Coding',
      title: 'Py Editor',
      description: 'Professional Python IDE with syntax highlighting and execution',
      age: 'Ages 12+',
      badge: null,
      icon: '🐍',
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      shadowColor: 'shadow-blue-500/50',
      route: '/py-editor',
      features: ['Monaco Editor', 'Code Execution', 'File Management'],
      emoji: '💻',
      color: '#3b82f6'
    },
    {
      id: 'py-notebook',
      category: 'Python Coding',
      title: 'Py Notebook',
      description: 'Jupyter-style interactive notebooks for data science',
      age: 'Ages 12+',
      badge: 'Soon',
      icon: '📓',
      gradient: 'from-indigo-500 via-purple-500 to-pink-500',
      shadowColor: 'shadow-indigo-500/50',
      route: '/py-notebook',
      features: ['Cell-based', 'Visualizations', 'Markdown'],
      emoji: '📊',
      color: '#6366f1'
    },
    {
      id: 'ml-environment',
      category: 'Advanced',
      title: 'Machine Learning',
      description: 'Train AI models for image classification and object detection',
      age: 'Ages 12+',
      badge: 'Soon',
      icon: '🧠',
      gradient: 'from-green-500 via-emerald-500 to-teal-500',
      shadowColor: 'shadow-green-500/50',
      route: '/ml-environment',
      features: ['AI Training', 'ESP32-CAM', 'Model Export'],
      emoji: '🤖',
      color: '#10b981'
    },
    {
      id: 'xr-studio',
      category: 'Advanced',
      title: '3D & XR Studio',
      description: 'Create immersive AR/VR experiences with 3D graphics',
      age: 'Ages 12+',
      badge: 'Soon',
      icon: '🎮',
      gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
      shadowColor: 'shadow-violet-500/50',
      route: '/xr-studio',
      features: ['3D Models', 'AR Markers', 'Physics'],
      emoji: '🌟',
      color: '#8b5cf6'
    },
  ];

  const categories = ['Block Coding', 'Python Coding', 'Advanced'];

  const handleCardClick = (env) => {
    if (env.badge === 'Soon') {
      const notification = document.createElement('div');
      notification.innerHTML = `
        <div style="
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%);
          color: white;
          padding: 32px 48px;
          border-radius: 20px;
          font-size: 24px;
          font-weight: bold;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
          z-index: 10000;
          animation: popIn 0.3s ease-out;
        ">
          ${env.icon} ${env.title} is coming soon! 🚀
        </div>
      `;
      document.body.appendChild(notification);
      setTimeout(() => {
        notification.style.transition = 'opacity 0.3s';
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
      }, 2000);
      return;
    }
    navigate(env.route);
  };

  const handleLogoutClick = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setUserInfo(null);
    onLogout?.();
  };

  const handleAuthSuccess = (data) => {
    setUserInfo(data.user);
    onAuthenticated?.();
  };

  return (
    <div style={{
      minHeight: '100vh',
      ...getGradientStyle(isDarkMode),
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          style={{
            position: 'absolute',
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: 'rgba(255, 255, 255, 0.6)',
            borderRadius: '50%',
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
            pointerEvents: 'none'
          }}
        />
      ))}

      {/* Animated Gradient Orbs with Parallax */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(6, 182, 212, 0.4) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        animation: 'pulse 8s ease-in-out infinite',
        transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
        transition: 'transform 0.3s ease-out'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '10%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(14, 116, 144, 0.3) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        animation: 'pulse 10s ease-in-out infinite',
        animationDelay: '2s',
        transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`,
        transition: 'transform 0.3s ease-out'
      }} />

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0) translateX(0); }
            25% { transform: translateY(-20px) translateX(10px); }
            50% { transform: translateY(-40px) translateX(-10px); }
            75% { transform: translateY(-20px) translateX(10px); }
          }
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 0.5; }
            50% { transform: scale(1.1); opacity: 0.8; }
          }
          @keyframes slideUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 20px rgba(6, 182, 212, 0.5), 0 0 40px rgba(6, 182, 212, 0.3); }
            50% { box-shadow: 0 0 40px rgba(6, 182, 212, 0.8), 0 0 80px rgba(6, 182, 212, 0.5); }
          }
          @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
          @keyframes popIn {
            from { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
            to { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          }
          .card-hover {
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .card-hover:hover {
            transform: translateY(-10px) scale(1.02);
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
          }
          .shimmer-text {
            background: linear-gradient(90deg, #fff 0%, #f0f0f0 50%, #fff 100%);
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: shimmer 3s linear infinite;
          }
        `}
      </style>

      {/* Navigation Bar */}
      <nav style={{
        position: 'relative',
        zIndex: 10,
        background: getTheme(isDarkMode).header,
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${getTheme(isDarkMode).border}`,
        padding: '16px 24px'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: `linear-gradient(135deg, ${getTheme(isDarkMode).primary} 0%, ${getTheme(isDarkMode).secondary} 100%)`,
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 4px 15px ${getTheme(isDarkMode).shadow}`,
              animation: 'rotate 10s linear infinite'
            }}>
              <Sparkles style={{ color: getTheme(isDarkMode).textInverse }} size={24} />
            </div>
            <div>
              <h1 style={{
                fontSize: '28px',
                fontWeight: 'bold',
                color: getTheme(isDarkMode).textInverse,
                margin: 0,
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
              }}>LeapBlocks</h1>
              <p style={{
                fontSize: '12px',
                color: getTheme(isDarkMode).textInverse,
                margin: 0
              }}>Visual Programming Platform</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button
              onClick={() => console.log('Tutorials clicked')}
              style={{
                background: getTheme(isDarkMode).buttonPrimary,
                border: 'none',
                color: getTheme(isDarkMode).textInverse,
                padding: '10px 20px',
                borderRadius: '10px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.3s',
                backdropFilter: 'blur(10px)',
                fontWeight: '600'
              }}
              onMouseOver={(e) => {
                e.target.style.background = getTheme(isDarkMode).buttonHover;
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = getTheme(isDarkMode).buttonPrimary;
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <BookOpen size={18} />
              <span>Tutorials</span>
            </button>
            
            {/* Theme Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              style={{
                background: getTheme(isDarkMode).buttonPrimary,
                border: 'none',
                color: getTheme(isDarkMode).textInverse,
                padding: '10px 16px',
                borderRadius: '10px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.3s',
                backdropFilter: 'blur(10px)',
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
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {isAuthenticated ? (
              <>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: getTheme(isDarkMode).buttonPrimary,
                  padding: '10px 16px',
                  borderRadius: '10px',
                  color: getTheme(isDarkMode).textInverse
                }}>
                  <User size={18} />
                  <span>{userInfo?.username}</span>
                </div>
                <button
                  onClick={handleLogoutClick}
                  style={{
                    background: `linear-gradient(135deg, ${getTheme(isDarkMode).error} 0%, ${getTheme(isDarkMode).error}99 100%)`,
                    border: 'none',
                    color: getTheme(isDarkMode).textInverse,
                    padding: '10px 20px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontWeight: 'bold',
                    boxShadow: `0 4px 15px ${getTheme(isDarkMode).shadow}`,
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                style={{
                  background: `linear-gradient(135deg, ${getTheme(isDarkMode).primary} 0%, ${getTheme(isDarkMode).secondary} 100%)`,
                  border: 'none',
                  color: getTheme(isDarkMode).textInverse,
                  padding: '10px 20px',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: 'bold',
                  boxShadow: `0 4px 15px ${getTheme(isDarkMode).shadow}`,
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              >
                <User size={18} />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div style={{
        position: 'relative',
        zIndex: 5,
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '60px 24px'
      }}>
        {/* Hero Section */}
        <div style={{
          textAlign: 'center',
          marginBottom: '80px',
          animation: 'slideUp 0.8s ease-out'
        }}>
          <h2 style={{
            fontSize: '72px',
            fontWeight: '900',
            color: getTheme(isDarkMode).textInverse,
            marginBottom: '24px',
            lineHeight: '1.2',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
          }}>
            What would you like to
            <br />
            <span className="shimmer-text">
              create today?
            </span>
          </h2>
          <p style={{
            fontSize: '24px',
            color: getTheme(isDarkMode).textSecondary,
            maxWidth: '700px',
            margin: '0 auto',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)'
          }}>
            Choose your coding adventure and start building amazing projects! ✨
          </p>
        </div>

        {/* Environment Cards by Category */}
        {categories.map((category, catIndex) => (
          <div key={category} style={{
            marginBottom: '60px',
            animation: 'slideUp 0.8s ease-out',
            animationDelay: `${catIndex * 0.2}s`,
            animationFillMode: 'backwards'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '32px'
            }}>
            <div style={{
              flex: 1,
              height: '2px',
              background: `linear-gradient(to right, ${getTheme(isDarkMode).border}, transparent)`,
              borderRadius: '2px'
            }} />
              <h3 style={{
                fontSize: '32px',
                fontWeight: 'bold',
                color: getTheme(isDarkMode).textInverse,
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
              }}>
                <Code size={32} style={{ color: 'rgba(255, 255, 255, 0.8)' }} />
                {category}
              </h3>
              <div style={{
                flex: 1,
                height: '2px',
                background: 'linear-gradient(to left, rgba(255, 255, 255, 0.5), transparent)',
                borderRadius: '2px'
              }} />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '24px'
            }}>
              {environments
                .filter(env => env.category === category)
                .map((env, index) => (
                  <div
                    key={env.id}
                    className="card-hover"
                    onClick={() => handleCardClick(env)}
                    onMouseEnter={() => setHoveredCard(env.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    style={{
                      position: 'relative',
                      background: getTheme(isDarkMode).surfaceDark,
                      backdropFilter: 'blur(20px)',
                      borderRadius: '24px',
                      padding: '32px',
                      cursor: env.badge === 'Soon' ? 'not-allowed' : 'pointer',
                      border: `1px solid ${getTheme(isDarkMode).border}`,
                      boxShadow: hoveredCard === env.id
                        ? `0 30px 60px ${getTheme(isDarkMode).shadow}, 0 0 40px ${env.color}40`
                        : `0 10px 30px ${getTheme(isDarkMode).shadow}`,
                      overflow: 'hidden',
                      opacity: env.badge === 'Soon' ? 0.7 : 1,
                      animation: 'slideUp 0.6s ease-out',
                      animationDelay: `${index * 0.1}s`,
                      animationFillMode: 'backwards'
                    }}
                  >
                    {/* Gradient Overlay */}
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: `linear-gradient(135deg, ${env.gradient.split(' ').slice(1).join(' ')})`,
                      opacity: hoveredCard === env.id ? 0.15 : 0,
                      transition: 'opacity 0.5s',
                      pointerEvents: 'none'
                    }} />

                    {/* Badge */}
                    {env.badge && (
                      <div style={{
                        position: 'absolute',
                        top: '16px',
                        right: '16px',
                        background: env.badge === 'Beta' ? '#f59e0b' : '#6b7280',
                        color: getTheme(isDarkMode).textInverse,
                        fontSize: '12px',
                        fontWeight: 'bold',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
                        animation: 'pulse 2s ease-in-out infinite'
                      }}>
                        {env.badge}
                      </div>
                    )}

                    {/* Icon */}
                    <div style={{
                      width: '80px',
                      height: '80px',
                      background: `linear-gradient(135deg, ${env.gradient.split(' ').slice(1).join(' ')})`,
                      borderRadius: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '48px',
                      marginBottom: '20px',
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
                      transform: hoveredCard === env.id ? 'scale(1.1) rotate(5deg)' : 'scale(1)',
                      transition: 'all 0.5s'
                    }}>
                      {env.icon}
                    </div>

                    {/* Content */}
                    <div style={{ position: 'relative', zIndex: 1 }}>
                      <h3 style={{
                        fontSize: '28px',
                        fontWeight: 'bold',
                        color: getTheme(isDarkMode).textInverse,
                        marginBottom: '12px',
                        textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
                      }}>
                        {env.title} {env.emoji}
                      </h3>

                      <p style={{
                        color: getTheme(isDarkMode).textSecondary,
                        fontSize: '16px',
                        marginBottom: '16px',
                        lineHeight: '1.6'
                      }}>
                        {env.description}
                      </p>

                      {/* Age Badge */}
                      <div style={{
                        display: 'inline-block',
                        background: getTheme(isDarkMode).buttonPrimary,
                        color: getTheme(isDarkMode).textInverse,
                        fontSize: '14px',
                        fontWeight: '600',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        marginBottom: '20px'
                      }}>
                        {env.age}
                      </div>

                      {/* Features */}
                      <div style={{ marginBottom: '24px' }}>
                        {env.features.map((feature, idx) => (
                          <div key={idx} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            marginBottom: '8px',
                            color: getTheme(isDarkMode).textSecondary,
                            fontSize: '14px'
                          }}>
                            <div style={{
                              width: '6px',
                              height: '6px',
                              background: `linear-gradient(135deg, ${env.gradient.split(' ').slice(1).join(' ')})`,
                              borderRadius: '50%',
                              boxShadow: `0 0 10px ${env.color}`
                            }} />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Action Button */}
                      <button style={{
                        width: '100%',
                        background: `linear-gradient(135deg, ${getTheme(isDarkMode).primary} 0%, ${getTheme(isDarkMode).secondary} 100%)`,
                        border: 'none',
                        color: getTheme(isDarkMode).textInverse,
                        fontWeight: 'bold',
                        fontSize: '16px',
                        padding: '16px',
                        borderRadius: '12px',
                        cursor: env.badge === 'Soon' ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '12px',
                        boxShadow: `0 4px 15px ${getTheme(isDarkMode).shadow}`,
                        transform: hoveredCard === env.id && env.badge !== 'Soon' ? 'scale(1.05)' : 'scale(1)',
                        transition: 'all 0.3s'
                      }}>
                        {env.badge === 'Soon' ? (
                          <>
                            <Sparkles size={20} />
                            Coming Soon
                          </>
                        ) : (
                          <>
                            <Play size={20} fill={getTheme(isDarkMode).textInverse} />
                            Start Coding
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}

        {/* Footer Stats */}
        <div style={{
          marginTop: '80px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px',
          animation: 'slideUp 1s ease-out'
        }}>
          {[
            { icon: '🎯', stat: '6', label: 'Coding Environments', color: '#06b6d4' },
            { icon: '🚀', stat: '∞', label: 'Possibilities', color: '#0891b2' },
            { icon: '💡', stat: '100%', label: 'Fun Learning', color: '#0e7490' },
          ].map((item, idx) => (
            <div key={idx} style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              padding: '32px',
              textAlign: 'center',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              transition: 'all 0.3s',
              animation: 'slideUp 0.8s ease-out',
              animationDelay: `${idx * 0.2}s`,
              animationFillMode: 'backwards',
              cursor: 'pointer'
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = `0 20px 40px rgba(0, 0, 0, 0.3), 0 0 30px ${item.color}40`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
              <div style={{
                fontSize: '56px',
                marginBottom: '12px',
                animation: 'bounce 2s ease-in-out infinite',
                animationDelay: `${idx * 0.3}s`
              }}>{item.icon}</div>
              <div style={{
                fontSize: '48px',
                fontWeight: 'black',
                color: getTheme(isDarkMode).textInverse,
                marginBottom: '8px',
                textShadow: `0 0 20px ${item.color}`
              }}>{item.stat}</div>
              <div style={{ color: getTheme(isDarkMode).textSecondary, fontSize: '16px', fontWeight: '600' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{
          position: 'fixed',
          bottom: '32px',
          right: '32px',
          width: '70px',
          height: '70px',
          background: `linear-gradient(135deg, ${getTheme(isDarkMode).primary} 0%, ${getTheme(isDarkMode).secondary} 100%)`,
          border: 'none',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 10px 30px rgba(6, 182, 212, 0.5)',
          zIndex: 100,
          animation: 'pulse 2s ease-in-out infinite',
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => e.target.style.transform = 'scale(1.1) rotate(15deg)'}
        onMouseLeave={(e) => e.target.style.transform = 'scale(1) rotate(0deg)'}
      >
        <Rocket style={{ color: getTheme(isDarkMode).textInverse }} size={32} />
      </button>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
};

export default SelectionScreen;
