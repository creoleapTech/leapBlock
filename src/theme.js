// Centralized Theme Configuration
// Apply light and dark themes across all pages

export const theme = {
  light: {
    // Primary Colors (Pictoblox Brand)
    primary: '#4C1F7A', // Deep Purple
    secondary: '#FF8C00', // Orange
    tertiary: '#9C27B0',

    // Background Colors
    background: '#F0F2F5',
    surfaceLight: '#FFFFFF',
    surfaceMedium: '#F5F5F5',
    surfaceDark: '#E0E0E0',

    // Canvas
    canvasBackground: '#FFFFFF',
    canvasGradient: {
      start: '#FFFFFF',
      end: '#F8F9FA'
    },
    gridColor: '#E0E0E0',
    gridAlpha: 0.5,
    gridBoldAlpha: 0.8,

    // Text Colors
    textPrimary: '#333333',
    textSecondary: '#666666',
    textLight: '#999999',
    textInverse: '#FFFFFF',

    // Component Colors
    header: '#4C1F7A', // Purple Header
    border: '#E0E0E0',
    borderLight: '#F0F0F0',
    shadow: 'rgba(0, 0, 0, 0.15)',

    // Category Colors (Scratch 3.0 Standard)
    motion: '#4C97FF',
    looks: '#9966FF',
    sound: '#CF63CF',
    events: '#FFBF00',
    control: '#FFAB19',
    sensing: '#5CB1D6',
    operators: '#59C059',
    variables: '#FF8C1A',
    myBlocks: '#FF6680',
    pen: '#0FBD8C',

    // Button & Interactive
    buttonPrimary: '#FF8C00',
    buttonHover: '#FFA500',
    buttonActive: '#E67E00',

    // Accent Colors
    success: '#4CAF50',
    successDark: '#388E3C',
    error: '#F44336',
    errorDark: '#D32F2F',
    warning: '#FFC107',
    warningDark: '#FFA000',
  },

  dark: {
    // Primary Colors
    primary: '#6A2C91',
    secondary: '#FF9F43',
    tertiary: '#B339C8',

    // Background Colors
    background: '#1E1E1E',
    surfaceLight: '#2D2D2D',
    surfaceMedium: '#333333',
    surfaceDark: '#252526',

    // Canvas
    canvasBackground: '#1E1E1E',
    canvasGradient: {
      start: '#1E1E1E',
      end: '#252526'
    },
    gridColor: '#333333',
    gridAlpha: 0.3,
    gridBoldAlpha: 0.5,

    // Text Colors
    textPrimary: '#FFFFFF',
    textSecondary: '#CCCCCC',
    textLight: '#999999',
    textInverse: '#000000',

    // Component Colors
    header: '#333333',
    border: '#444444',
    borderLight: '#333333',
    shadow: 'rgba(0, 0, 0, 0.4)',

    // Category Colors (Same as light for consistency)
    motion: '#4C97FF',
    looks: '#9966FF',
    sound: '#CF63CF',
    events: '#FFBF00',
    control: '#FFAB19',
    sensing: '#5CB1D6',
    operators: '#59C059',
    variables: '#FF8C1A',
    myBlocks: '#FF6680',
    pen: '#0FBD8C',

    // Button & Interactive
    buttonPrimary: '#FF9F43',
    buttonHover: '#FFB74D',
    buttonActive: '#F57C00',

    // Accent Colors
    success: '#66BB6A',
    successDark: '#43A047',
    error: '#EF5350',
    errorDark: '#E53935',
    warning: '#FFCA28',
    warningDark: '#FFB300',
  }
};

// Separate functions for light and dark themes
export const getLightTheme = () => {
  return theme.light;
};

export const getDarkTheme = () => {
  return theme.dark;
};

// Helper function to get current theme based on mode
export const getTheme = (isDarkMode) => {
  return isDarkMode ? getDarkTheme() : getLightTheme();
};

// Reusable style generators
export const getGradientStyle = (isDarkMode) => {
  const currentTheme = getTheme(isDarkMode);
  return {
    background: currentTheme.background,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden'
  };
};

export const getHeaderStyle = (isDarkMode) => {
  const currentTheme = getTheme(isDarkMode);
  return {
    background: currentTheme.header,
    backdropFilter: 'blur(20px)',
    padding: '12px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: `0 4px 30px ${currentTheme.shadow}`,
    borderBottom: `1px solid ${currentTheme.border}`,
    position: 'relative',
    zIndex: 10
  };
};

export const getButtonStyle = (isDarkMode, hover = false) => {
  const currentTheme = getTheme(isDarkMode);
  return {
    background: hover ? currentTheme.buttonHover : currentTheme.buttonPrimary,
    border: 'none',
    color: currentTheme.textInverse,
    padding: '10px 16px',
    borderRadius: '12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: '600',
    transition: 'all 0.3s',
    backdropFilter: 'blur(10px)'
  };
};

export const getCanvasStyle = (isDarkMode) => {
  const currentTheme = getTheme(isDarkMode);
  return {
    canvasBackground: currentTheme.canvasBackground,
    gridColor: currentTheme.gridColor,
    gridAlpha: currentTheme.gridAlpha,
    gridBoldAlpha: currentTheme.gridBoldAlpha
  };
};

export const getSidebarStyle = (isDarkMode) => {
  const currentTheme = getTheme(isDarkMode);
  return {
    background: currentTheme.surfaceDark,
    backdropFilter: 'blur(20px)',
    borderLeft: `1px solid ${currentTheme.border}`,
    display: 'flex',
    flexDirection: 'column',
    boxShadow: `-4px 0 30px ${currentTheme.shadow}`,
    position: 'relative',
    zIndex: 5
  };
};

export const getCategoryColor = (category, isDarkMode) => {
  const currentTheme = getTheme(isDarkMode);
  const colorMap = {
    motion: currentTheme.motion,
    looks: currentTheme.looks,
    sound: currentTheme.sound,
    events: currentTheme.events,
    control: currentTheme.control,
    pen: currentTheme.pen,
  };
  return colorMap[category] || '#6b7280';
};

export const getTextStyle = (isDarkMode, level = 'primary') => {
  const currentTheme = getTheme(isDarkMode);
  const textMap = {
    primary: currentTheme.textPrimary,
    secondary: currentTheme.textSecondary,
    light: currentTheme.textLight,
    inverse: currentTheme.textInverse
  };
  return textMap[level] || currentTheme.textPrimary;
};
