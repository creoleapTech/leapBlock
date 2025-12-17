import React from 'react';

const BlockRenderer = ({ block, color, children }) => {
    const shape = block.shape || 'stack';
    const isReporter = block.action && (block.isValue || block.isBoolean);

    // Dimensions
    const height = 40;
    const notchWidth = 15;
    const notchHeight = 4;
    const cornerRadius = 4;

    // Colors
    const mainColor = color;
    const strokeColor = 'rgba(0,0,0,0.2)';

    // Generate SVG Path
    let path = '';

    if (shape === 'hat') {
        // Hat: Rounded top, notch on bottom
        path = `
      M 0 ${height / 2} 
      Q 0 0 25 0 
      L 100 0 
      L 100% 0 
      L 100% ${height} 
      L ${20 + notchWidth} ${height} 
      L ${20 + notchWidth / 2} ${height + notchHeight} 
      L 20 ${height} 
      L 0 ${height} 
      Z
    `.replace(/\s+/g, ' ');
    } else if (shape === 'cap') {
        // Cap: Notch on top, flat bottom
        path = `
      M 0 0 
      L 20 0 
      L ${20 + notchWidth / 2} ${notchHeight} 
      L ${20 + notchWidth} 0 
      L 100% 0 
      L 100% ${height} 
      L 0 ${height} 
      Z
    `.replace(/\s+/g, ' ');
    } else if (shape === 'c-block') {
        // C-Block: Complex... for now treat as stack but we need to handle the "mouth"
        // This is hard to do with a single generic renderer without knowing the height of content.
        // For simplicity in this iteration, we'll render the TOP part of the C-block.
        path = `
      M 0 0 
      L 20 0 
      L ${20 + notchWidth / 2} ${notchHeight} 
      L ${20 + notchWidth} 0 
      L 100% 0 
      L 100% ${height} 
      L ${20 + notchWidth} ${height} 
      L ${20 + notchWidth / 2} ${height + notchHeight} 
      L 20 ${height} 
      L 10 ${height} 
      L 10 ${height + 10} 
      L 0 ${height + 10} 
      Z
    `.replace(/\s+/g, ' ');
    } else if (isReporter) {
        if (block.isBoolean) {
            // Hexagon
            path = `
        M 0 ${height / 2} 
        L 10 0 
        L calc(100% - 10px) 0 
        L 100% ${height / 2} 
        L calc(100% - 10px) ${height} 
        L 10 ${height} 
        Z
      `.replace(/\s+/g, ' ');
        } else {
            // Pill (Reporter)
            path = `
        M ${height / 2} 0 
        L calc(100% - ${height / 2}px) 0 
        A ${height / 2} ${height / 2} 0 0 1 calc(100% - ${height / 2}px) ${height} 
        L ${height / 2} ${height} 
        A ${height / 2} ${height / 2} 0 0 1 ${height / 2} 0 
        Z
      `.replace(/\s+/g, ' ');
        }
    } else {
        // Stack: Notch on top, notch on bottom
        path = `
      M 0 0 
      L 20 0 
      L ${20 + notchWidth / 2} ${notchHeight} 
      L ${20 + notchWidth} 0 
      L 100% 0 
      L 100% ${height} 
      L ${20 + notchWidth} ${height} 
      L ${20 + notchWidth / 2} ${height + notchHeight} 
      L 20 ${height} 
      L 0 ${height} 
      Z
    `.replace(/\s+/g, ' ');
    }

    // Styles
    const style = {
        filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.2))',
    };

    return (
        <div className="relative inline-flex items-center justify-center select-none group">
            <svg
                className="absolute top-0 left-0 w-full h-full -z-10 overflow-visible"
                style={style}
            >
                <path d={path} fill={mainColor} stroke={strokeColor} strokeWidth="1" />
            </svg>
            <div className={`relative z-10 px-3 py-2 text-white text-xs font-bold flex items-center gap-2 ${isReporter ? 'px-4' : ''}`}>
                {children}
            </div>
        </div>
    );
};

export default BlockRenderer;
