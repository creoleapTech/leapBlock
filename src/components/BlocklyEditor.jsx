import React, { useEffect, useRef, useState } from 'react';
import * as Blockly from 'blockly';
import { pythonGenerator } from 'blockly/python';
import { Copy, Download, Play, Trash2, Moon, Sun, Save } from 'lucide-react';
import { getTheme, getHeaderStyle, getGradientStyle } from '../theme';
import {
  initializeBlockly,
  generatePythonCode,
  saveWorkspaceToStorage,
  loadWorkspaceFromStorage,
  clearWorkspace
} from '../utils/blocklyIntegration';

const BlocklyEditor = ({ isDarkMode, setIsDarkMode }) => {
  const blocklyDiv = useRef(null);
  const workspaceRef = useRef(null);
  const [generatedCode, setGeneratedCode] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  // Blockly toolbox definition
  const toolbox = {
    kind: 'categoryToolbox',
    contents: [
      {
        kind: 'category',
        name: 'Motion',
        colour: '#4A90E2',
        contents: [
          {
            kind: 'block',
            type: 'motion_move'
          },
          {
            kind: 'block',
            type: 'motion_turn'
          },
          {
            kind: 'block',
            type: 'math_number'
          }
        ]
      },
      {
        kind: 'category',
        name: 'Looks',
        colour: '#9B59B6',
        contents: [
          {
            kind: 'block',
            type: 'looks_say'
          },
          {
            kind: 'block',
            type: 'looks_change_color'
          },
          {
            kind: 'block',
            type: 'text'
          },
          {
            kind: 'block',
            type: 'colour_picker'
          }
        ]
      },
      {
        kind: 'category',
        name: 'Control',
        colour: '#FFAB19',
        contents: [
          {
            kind: 'block',
            type: 'control_repeat'
          },
          {
            kind: 'block',
            type: 'control_if'
          },
          {
            kind: 'block',
            type: 'math_number'
          }
        ]
      },
      {
        kind: 'category',
        name: 'Logic',
        colour: '#40BF4A',
        contents: [
          {
            kind: 'block',
            type: 'logic_compare'
          },
          {
            kind: 'block',
            type: 'math_number'
          }
        ]
      },
      {
        kind: 'category',
        name: 'Events',
        colour: '#FFD500',
        contents: [
          {
            kind: 'block',
            type: 'event_on_start'
          }
        ]
      }
    ]
  };

  // Initialize Blockly
  useEffect(() => {
    if (!blocklyDiv.current) return;

    // Initialize custom blocks
    initializeBlockly();

    // Create workspace
    workspaceRef.current = Blockly.inject(blocklyDiv.current, {
      toolbox: toolbox,
      grid: {
        spacing: 20,
        length: 3,
        colour: isDarkMode ? '#444' : '#ccc',
        snap: true
      },
      theme: isDarkMode ? Blockly.Themes.Dark : Blockly.Themes.Light,
      zoom: {
        controls: true,
        wheel: true,
        startScale: 1.0,
        maxScale: 3,
        minScale: 0.3
      },
      move: {
        scrollbars: true,
        drag: true,
        wheel: false
      },
      renderer: 'geras',
      oneBasedIndex: true,
      enableRealtime: false,
      trashcan: true,
      collapse: true,
      comments: true,
      disable: true,
      maxBlocks: Infinity,
      maxInstances: Infinity,
      rtl: false,
      sounds: true
    });

    // Load saved workspace
    loadWorkspaceFromStorage(workspaceRef.current, 'blockly_main_workspace');

    // Update code on change
    const updateCode = () => {
      const code = generatePythonCode(workspaceRef.current);
      setGeneratedCode(code);
    };

    workspaceRef.current.addChangeListener(updateCode);
    updateCode();

    return () => {
      if (workspaceRef.current) {
        workspaceRef.current.dispose();
      }
    };
  }, [isDarkMode]);

  const handleRun = () => {
    setIsRunning(true);
    try {
      // Execute generated Python code
      console.log('Generated Code:\n', generatedCode);
      // In a real app, you'd send this to a Python executor
      setTimeout(() => setIsRunning(false), 2000);
    } catch (error) {
      console.error('Error running code:', error);
      setIsRunning(false);
    }
  };

  const handleSave = () => {
    saveWorkspaceToStorage(workspaceRef.current, 'blockly_main_workspace');
    alert('Workspace saved!');
  };

  const handleClear = () => {
    if (window.confirm('Clear all blocks?')) {
      clearWorkspace(workspaceRef.current);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    alert('Code copied to clipboard!');
  };

  const handleDownloadCode = () => {
    const element = document.createElement('a');
    const file = new Blob([generatedCode], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'program.py';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div style={{ ...getGradientStyle(isDarkMode), minHeight: '100vh' }}>
      {/* Header */}
      <div style={getHeaderStyle(isDarkMode)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <h1 style={{ color: getTheme(isDarkMode).textInverse, margin: 0, fontSize: '20px' }}>
            Blockly Editor
          </h1>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button
            onClick={handleRun}
            disabled={isRunning}
            style={{
              background: isRunning ? getTheme(isDarkMode).buttonHover : getTheme(isDarkMode).buttonPrimary,
              border: 'none',
              color: getTheme(isDarkMode).textInverse,
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: isRunning ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600'
            }}
          >
            <Play size={18} /> Run
          </button>
          <button
            onClick={handleSave}
            style={{
              background: getTheme(isDarkMode).buttonPrimary,
              border: 'none',
              color: getTheme(isDarkMode).textInverse,
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600'
            }}
          >
            <Save size={18} /> Save
          </button>
          <button
            onClick={handleCopyCode}
            style={{
              background: getTheme(isDarkMode).buttonPrimary,
              border: 'none',
              color: getTheme(isDarkMode).textInverse,
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600'
            }}
          >
            <Copy size={18} /> Copy Code
          </button>
          <button
            onClick={handleDownloadCode}
            style={{
              background: getTheme(isDarkMode).buttonPrimary,
              border: 'none',
              color: getTheme(isDarkMode).textInverse,
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600'
            }}
          >
            <Download size={18} /> Download
          </button>
          <button
            onClick={handleClear}
            style={{
              background: getTheme(isDarkMode).buttonPrimary,
              border: 'none',
              color: getTheme(isDarkMode).textInverse,
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600'
            }}
          >
            <Trash2 size={18} /> Clear
          </button>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            style={{
              background: getTheme(isDarkMode).buttonPrimary,
              border: 'none',
              color: getTheme(isDarkMode).textInverse,
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600'
            }}
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ display: 'flex', height: 'calc(100vh - 70px)' }}>
        {/* Blockly Workspace */}
        <div
          ref={blocklyDiv}
          style={{
            flex: 1,
            background: isDarkMode ? '#1a1a2e' : '#ffffff',
            border: `1px solid ${getTheme(isDarkMode).border}`
          }}
        />

        {/* Code Output */}
        <div
          style={{
            width: '300px',
            background: getTheme(isDarkMode).surfaceDark,
            backdropFilter: 'blur(20px)',
            borderLeft: `1px solid ${getTheme(isDarkMode).border}`,
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto'
          }}
        >
          <div style={{
            padding: '16px',
            borderBottom: `1px solid ${getTheme(isDarkMode).border}`,
            fontWeight: 'bold',
            color: getTheme(isDarkMode).textInverse
          }}>
            Generated Python Code
          </div>
          <pre style={{
            flex: 1,
            padding: '16px',
            margin: 0,
            overflowY: 'auto',
            color: getTheme(isDarkMode).textPrimary,
            fontSize: '12px',
            fontFamily: 'monospace',
            background: getTheme(isDarkMode).surfaceMedium
          }}>
            {generatedCode || '// No code generated yet'}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default BlocklyEditor;
