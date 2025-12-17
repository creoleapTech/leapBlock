import React from 'react';
import { GripVertical, Plus, Trash2 } from 'lucide-react';
import { getTheme } from '../theme';

/**
 * BlockCard - Individual block card component
 * Mimics Blockly-style blocks with proper styling
 */
const BlockCard = ({
  block,
  categoryColor,
  isDarkMode,
  onDragStart,
  onRemove,
  index,
  isInProgram = false
}) => {
  const theme = getTheme(isDarkMode);

  // Extract number/icon for top-right corner
  const blockNumber = block.number || 1;

  // Get block emoji based on action
  const getBlockIcon = () => {
    switch (block.action) {
      case 'move': return '→';
      case 'turn': return block.value < 0 ? '↺' : '↻';
      case 'point': return '📍';
      case 'goto': return '🎯';
      case 'say': return '💬';
      case 'think': return '💭';
      case 'show': return '👁️';
      case 'hide': return '🙈';
      case 'playSound': return '🔊';
      case 'wait': return '⏱️';
      case 'repeat': return '🔄';
      case 'penDown': return '📝';
      case 'penUp': return '✋';
      case 'setPenColor': return '🎨';
      default: return '◆';
    }
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      style={{
        background: categoryColor,
        borderRadius: '12px',
        padding: '12px 16px',
        marginBottom: '8px',
        cursor: isInProgram ? 'grab' : 'pointer',
        userSelect: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        boxShadow: isDarkMode 
          ? `0 4px 12px rgba(0, 0, 0, 0.4)` 
          : `0 4px 12px ${categoryColor}40`,
        transition: 'all 0.2s ease',
        position: 'relative',
        overflow: 'hidden',
        border: `2px solid ${categoryColor}`,
        minHeight: '44px'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.02)';
        e.currentTarget.style.boxShadow = isDarkMode
          ? `0 6px 16px rgba(0, 0, 0, 0.6)`
          : `0 6px 16px ${categoryColor}60`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = isDarkMode 
          ? `0 4px 12px rgba(0, 0, 0, 0.4)` 
          : `0 4px 12px ${categoryColor}40`;
      }}
      className="block-card"
    >
      {/* Drag Handle */}
      {isInProgram && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          opacity: 0.8,
          marginRight: '4px'
        }}>
          <GripVertical size={16} />
        </div>
      )}

      {/* Block Icon */}
      <div style={{
        fontSize: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: '32px'
      }}>
        {getBlockIcon()}
      </div>

      {/* Block Label */}
      <div style={{
        flex: 1,
        color: 'white',
        fontWeight: '600',
        fontSize: '13px',
        lineHeight: '1.4',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <span>{block.label}</span>
        {block.value && typeof block.value !== 'object' && (
          <span style={{
            background: 'rgba(255, 255, 255, 0.3)',
            padding: '2px 6px',
            borderRadius: '4px',
            fontSize: '11px',
            fontWeight: '700'
          }}>
            {block.value}
          </span>
        )}
      </div>

      {/* Block Number (Top Right Badge) */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.25)',
        borderRadius: '50%',
        width: '28px',
        height: '28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
        fontSize: '12px',
        border: '2px solid white',
        flexShrink: 0,
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
      }}>
        {blockNumber}
      </div>

      {/* Remove Button */}
      {isInProgram && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.(index);
          }}
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            border: 'none',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '6px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
            opacity: 0.8
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.4)';
            e.currentTarget.style.opacity = '1';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
            e.currentTarget.style.opacity = '0.8';
          }}
        >
          <Trash2 size={14} />
        </button>
      )}
    </div>
  );
};

export default BlockCard;
