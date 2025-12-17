import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Square, RotateCcw, Home, ZoomIn, ZoomOut, Maximize2, Save, Moon, Sun } from 'lucide-react';
import { getTheme, getGradientStyle, getHeaderStyle, getCategoryColor } from '../theme';

const JuniorBlocksExact = () => {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const [blocks, setBlocks] = useState([]);
  const [spritePosition, setSpritePosition] = useState({ x: 400, y: 250 });
  const [spriteRotation, setSpriteRotation] = useState(0);
  const [spriteSize, setSpriteSize] = useState(1);
  const [spriteVisible, setSpriteVisible] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('motion');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [speech, setSpeech] = useState({ text: '', type: '' });
  const [penDown, setPenDown] = useState(false);
  const [penColor, setPenColor] = useState('#FF0000');
  const [drawings, setDrawings] = useState([]);
  const [showGrid, setShowGrid] = useState(true);
  const [canvasZoom, setCanvasZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [draggedBlock, setDraggedBlock] = useState(null);
  const [mode, setMode] = useState('stage'); // 'stage' or 'upload'
  const [selectedBoard, setSelectedBoard] = useState('evive');
  const [showExtensions, setShowExtensions] = useState(false);
  const [activeTab, setActiveTab] = useState('block'); // 'block' or 'python'

  const categories = [
    { id: 'motion', icon: 'motion', color: '#4C97FF', label: 'Motion' },
    { id: 'looks', icon: 'looks', color: '#9966FF', label: 'Looks' },
    { id: 'sound', icon: 'sound', color: '#CF63CF', label: 'Sound' },
    { id: 'events', icon: 'events', color: '#FFBF00', label: 'Events' },
    { id: 'control', icon: 'control', color: '#FFAB19', label: 'Control' },
    { id: 'sensing', icon: 'sensing', color: '#5CB1D6', label: 'Sensing' },
    { id: 'operators', icon: 'operators', color: '#59C059', label: 'Operators' },
    { id: 'variables', icon: 'variables', color: '#FF8C1A', label: 'Variables' },
    { id: 'myBlocks', icon: 'myBlocks', color: '#FF6680', label: 'My Blocks' },
    { id: 'pen', icon: 'pen', color: '#0FBD8C', label: 'Pen' },
  ];

  const allBlocks = {
    motion: [
      { id: 'move-10', label: 'move 10 steps', value: 10, action: 'move' },
      { id: 'turn-right-15', label: 'turn ↻ 15 degrees', value: 15, action: 'turn' },
      { id: 'turn-left-15', label: 'turn ↺ 15 degrees', value: -15, action: 'turn' },
      { id: 'goto-random', label: 'go to random position', action: 'gotoRandom' },
      { id: 'goto-xy', label: 'go to x: 0 y: 0', value: { x: 0, y: 0 }, action: 'goto' },
      { id: 'glide-random', label: 'glide 1 secs to random position', value: 1, action: 'glideRandom' },
      { id: 'glide-xy', label: 'glide 1 secs to x: 0 y: 0', value: { t: 1, x: 0, y: 0 }, action: 'glideXY' },
      { id: 'point-direction', label: 'point in direction 90', value: 90, action: 'point' },
      { id: 'point-mouse', label: 'point towards mouse-pointer', action: 'pointMouse' },
      { id: 'change-x', label: 'change x by 10', value: 10, action: 'changeX' },
      { id: 'set-x', label: 'set x to 0', value: 0, action: 'setX' },
      { id: 'change-y', label: 'change y by 10', value: 10, action: 'changeY' },
      { id: 'set-y', label: 'set y to 0', value: 0, action: 'setY' },
      { id: 'bounce', label: 'if on edge, bounce', action: 'bounce' },
      { id: 'rotation-style', label: 'set rotation style left-right', value: 'left-right', action: 'setRotationStyle' },
      { id: 'x-position', label: 'x position', action: 'reporter' },
      { id: 'y-position', label: 'y position', action: 'reporter' },
      { id: 'direction', label: 'direction', action: 'reporter' },
    ],
    looks: [
      { id: 'say-time', label: 'say Hello! for 2 seconds', value: 'Hello!', duration: 2000, action: 'say' },
      { id: 'say', label: 'say Hello!', value: 'Hello!', action: 'say' },
      { id: 'think-time', label: 'think Hmm... for 2 seconds', value: 'Hmm...', duration: 2000, action: 'think' },
      { id: 'think', label: 'think Hmm...', value: 'Hmm...', action: 'think' },
      { id: 'switch-costume', label: 'switch costume to costume1', value: 'costume1', action: 'switchCostume' },
      { id: 'next-costume', label: 'next costume', action: 'nextCostume' },
      { id: 'switch-backdrop', label: 'switch backdrop to backdrop1', value: 'backdrop1', action: 'switchBackdrop' },
      { id: 'next-backdrop', label: 'next backdrop', action: 'nextBackdrop' },
      { id: 'change-size', label: 'change size by 10', value: 10, action: 'changeSize' },
      { id: 'set-size', label: 'set size to 100%', value: 100, action: 'setSize' },
      { id: 'change-effect', label: 'change color effect by 25', value: { effect: 'color', val: 25 }, action: 'changeEffect' },
      { id: 'set-effect', label: 'set color effect to 0', value: { effect: 'color', val: 0 }, action: 'setEffect' },
      { id: 'clear-effects', label: 'clear graphic effects', action: 'clearEffects' },
      { id: 'show', label: 'show', action: 'show' },
      { id: 'hide', label: 'hide', action: 'hide' },
      { id: 'front-layer', label: 'go to front layer', action: 'frontLayer' },
      { id: 'forward-layers', label: 'go forward 1 layers', value: 1, action: 'forwardLayers' },
      { id: 'costume-number', label: 'costume number', action: 'reporter' },
      { id: 'backdrop-number', label: 'backdrop number', action: 'reporter' },
      { id: 'size', label: 'size', action: 'reporter' },
    ],
    sound: [
      { id: 'play-until-done', label: 'play sound Meow until done', value: 'meow', action: 'playSoundWait' },
      { id: 'play', label: 'start sound Meow', value: 'meow', action: 'playSound' },
      { id: 'stop-all-sounds', label: 'stop all sounds', action: 'stopSounds' },
      { id: 'change-pitch', label: 'change pitch effect by 10', value: 10, action: 'changePitch' },
      { id: 'set-pitch', label: 'set pitch effect to 100', value: 100, action: 'setPitch' },
      { id: 'clear-sound-effects', label: 'clear sound effects', action: 'clearSoundEffects' },
      { id: 'change-volume', label: 'change volume by -10', value: -10, action: 'changeVolume' },
      { id: 'set-volume', label: 'set volume to 100%', value: 100, action: 'setVolume' },
      { id: 'volume', label: 'volume', action: 'reporter' },
    ],
    events: [
      { id: 'when-flag', label: 'when 🚩 clicked', action: 'whenFlag', isEvent: true },
      { id: 'when-flag', label: 'when 🚩 clicked', action: 'whenFlag', type: 'hat' },
      { id: 'when-key', label: 'when space key pressed', value: 'space', action: 'whenKey', type: 'hat' },
      { id: 'when-clicked', label: 'when this sprite clicked', action: 'whenClicked', type: 'hat' },
      { id: 'when-backdrop', label: 'when backdrop switches to backdrop1', value: 'backdrop1', action: 'whenBackdrop', type: 'hat' },
      { id: 'when-loudness', label: 'when loudness > 10', value: { prop: 'loudness', val: 10 }, action: 'whenSensor', type: 'hat' },
      { id: 'broadcast', label: 'broadcast message1', value: 'message1', action: 'broadcast' },
      { id: 'broadcast-wait', label: 'broadcast message1 and wait', value: 'message1', action: 'broadcastWait' },
      { id: 'when-receive', label: 'when I receive message1', value: 'message1', action: 'whenReceive', type: 'hat' },
    ],
    control: [
      { id: 'wait', label: 'wait 1 seconds', value: 1, action: 'wait' },
      { id: 'repeat', label: 'repeat 10', value: 10, action: 'repeat', type: 'c-block' },
      { id: 'forever', label: 'forever', action: 'forever', type: 'c-block' },
      { id: 'if', label: 'if < > then', action: 'if', type: 'c-block' },
      { id: 'if-else', label: 'if < > then ... else', action: 'ifElse', type: 'c-block' },
      { id: 'wait-until', label: 'wait until < >', action: 'waitUntil' },
      { id: 'repeat-until', label: 'repeat until < >', action: 'repeatUntil', type: 'c-block' },
      { id: 'stop', label: 'stop all', value: 'all', action: 'stop' },
      { id: 'start-clone', label: 'when I start as a clone', action: 'startClone', type: 'hat' },
      { id: 'create-clone', label: 'create clone of myself', value: 'myself', action: 'createClone' },
      { id: 'delete-clone', label: 'delete this clone', action: 'deleteClone' },
    ],
    pen: [
      { id: 'clear', label: 'erase all', action: 'clearPen' },
      { id: 'pen-down', label: 'pen down', action: 'penDown' },
      { id: 'pen-up', label: 'pen up', action: 'penUp' },
      { id: 'pen-color-red', label: 'set pen color to red', value: '#FF0000', action: 'setPenColor' },
      { id: 'pen-color-blue', label: 'set pen color to blue', value: '#0000FF', action: 'setPenColor' },
      { id: 'pen-color-green', label: 'set pen color to green', value: '#00FF00', action: 'setPenColor' },
    ],
    sensing: [
      { id: 'touching', label: 'touching mouse-pointer?', value: 'mouse-pointer', action: 'sensing', type: 'boolean' },
      { id: 'touching-color', label: 'touching color?', value: '#FF0000', action: 'sensing', type: 'boolean' },
      { id: 'color-touching', label: 'color ? is touching ?', value: { c1: '#FF0000', c2: '#00FF00' }, action: 'sensing', type: 'boolean' },
      { id: 'distance', label: 'distance to mouse-pointer', value: 'mouse-pointer', action: 'reporter' },
      { id: 'ask-wait', label: 'ask What\'s your name? and wait', value: 'What\'s your name?', action: 'ask' },
      { id: 'answer', label: 'answer', action: 'reporter' },
      { id: 'key-pressed', label: 'key space pressed?', value: 'space', action: 'sensing', type: 'boolean' },
      { id: 'mouse-down', label: 'mouse down?', action: 'sensing', type: 'boolean' },
      { id: 'mouse-x', label: 'mouse x', action: 'reporter' },
      { id: 'mouse-y', label: 'mouse y', action: 'reporter' },
      { id: 'drag-mode', label: 'set drag mode draggable', value: 'draggable', action: 'setDragMode' },
      { id: 'loudness', label: 'loudness', action: 'reporter' },
      { id: 'timer', label: 'timer', action: 'reporter' },
      { id: 'reset-timer', label: 'reset timer', action: 'resetTimer' },
      { id: 'attribute-of', label: 'x position of Sprite1', value: { prop: 'x position', obj: 'Sprite1' }, action: 'reporter' },
      { id: 'current-time', label: 'current year', value: 'year', action: 'reporter' },
      { id: 'days-since-2000', label: 'days since 2000', action: 'reporter' },
      { id: 'username', label: 'username', action: 'reporter' },
    ],
    operators: [
      { id: 'add', label: '() + ()', action: 'operator', type: 'reporter' },
      { id: 'subtract', label: '() - ()', action: 'operator', type: 'reporter' },
      { id: 'multiply', label: '() * ()', action: 'operator', type: 'reporter' },
      { id: 'divide', label: '() / ()', action: 'operator', type: 'reporter' },
      { id: 'random', label: 'pick random 1 to 10', value: { min: 1, max: 10 }, action: 'operator', type: 'reporter' },
      { id: 'gt', label: '() > 50', value: 50, action: 'operator', type: 'boolean' },
      { id: 'lt', label: '() < 50', value: 50, action: 'operator', type: 'boolean' },
      { id: 'eq', label: '() = 50', value: 50, action: 'operator', type: 'boolean' },
      { id: 'and', label: '() and ()', action: 'operator', type: 'boolean' },
      { id: 'or', label: '() or ()', action: 'operator', type: 'boolean' },
      { id: 'not', label: 'not ()', action: 'operator', type: 'boolean' },
      { id: 'join', label: 'join apple banana', value: { s1: 'apple', s2: 'banana' }, action: 'operator', type: 'reporter' },
      { id: 'letter-of', label: 'letter 1 of apple', value: { n: 1, s: 'apple' }, action: 'operator', type: 'reporter' },
      { id: 'length', label: 'length of apple', value: 'apple', action: 'operator', type: 'reporter' },
      { id: 'contains', label: 'apple contains a?', value: { s1: 'apple', s2: 'a' }, action: 'operator', type: 'boolean' },
      { id: 'mod', label: '() mod ()', action: 'operator', type: 'reporter' },
      { id: 'round', label: 'round ()', action: 'operator', type: 'reporter' },
      { id: 'math-op', label: 'abs of ()', value: 'abs', action: 'operator', type: 'reporter' },
    ],
    variables: [
      { id: 'make-variable', label: 'Make a Variable', action: 'button' },
      { id: 'my-variable', label: 'my variable', action: 'reporter' },
      { id: 'set-variable', label: 'set my variable to 0', value: 0, action: 'variable' },
      { id: 'change-variable', label: 'change my variable by 1', value: 1, action: 'variable' },
      { id: 'show-variable', label: 'show variable my variable', action: 'variable' },
      { id: 'hide-variable', label: 'hide variable my variable', action: 'variable' },
      { id: 'make-list', label: 'Make a List', action: 'button' },
      { id: 'my-list', label: 'my list', action: 'reporter' },
      { id: 'add-to-list', label: 'add thing to my list', value: 'thing', action: 'list' },
      { id: 'delete-of-list', label: 'delete 1 of my list', value: 1, action: 'list' },
      { id: 'delete-all-list', label: 'delete all of my list', action: 'list' },
      { id: 'insert-list', label: 'insert thing at 1 of my list', value: { item: 'thing', idx: 1 }, action: 'list' },
      { id: 'replace-list', label: 'replace item 1 of my list with thing', value: { idx: 1, item: 'thing' }, action: 'list' },
      { id: 'item-list', label: 'item 1 of my list', value: 1, action: 'list', type: 'reporter' },
      { id: 'item-num-list', label: 'item # of thing in my list', value: 'thing', action: 'list', type: 'reporter' },
      { id: 'length-list', label: 'length of my list', action: 'list', type: 'reporter' },
      { id: 'list-contains', label: 'my list contains thing?', value: 'thing', action: 'list', type: 'boolean' },
      { id: 'show-list', label: 'show list my list', action: 'list' },
      { id: 'hide-list', label: 'hide list my list', action: 'list' },
    ],
    myBlocks: [
      { id: 'make-block', label: 'Make a Block', action: 'button' },
    ]
  };

  const currentBlocks = allBlocks[selectedCategory] || [];

  const zoomIn = () => setCanvasZoom(prev => Math.min(prev + 0.2, 2));
  const zoomOut = () => setCanvasZoom(prev => Math.max(prev - 0.2, 0.5));

  const toggleFullscreen = () => {
    const elem = canvasRef.current?.parentElement;
    if (!document.fullscreenElement) {
      elem?.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const goToHome = () => {
    setSpritePosition({ x: 400, y: 250 });
    setSpriteRotation(0);
  };

  const resetSprite = () => {
    setSpritePosition({ x: 400, y: 250 });
    setSpriteRotation(0);
    setSpriteSize(1);
    setSpriteVisible(true);
    setSpeech({ text: '', type: '' });
    setPenDown(false);
    setDrawings([]);
  };

  const styles = `
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    ::-webkit-scrollbar {
      width: 6px;
    }
    ::-webkit-scrollbar-track {
      background: rgba(0,0,0,0.05);
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(0,0,0,0.2);
      border-radius: 3px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(0,0,0,0.3);
    }
  `;

  // Canvas drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Polyfill for roundRect
    if (!ctx.roundRect) {
      ctx.roundRect = function (x, y, w, h, r) {
        if (w < 2 * r) r = w / 2;
        if (h < 2 * r) r = h / 2;
        this.moveTo(x + r, y);
        this.arcTo(x + w, y, x + w, y + h, r);
        this.arcTo(x + w, y + h, x, y + h, r);
        this.arcTo(x, y + h, x, y, r);
        this.arcTo(x, y, x + w, y, r);
        this.closePath();
      };
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, isDarkMode ? '#1a1a2e' : '#f8f9fa');
    gradient.addColorStop(1, isDarkMode ? '#16213e' : '#e9ecef');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid
    if (showGrid) {
      ctx.strokeStyle = isDarkMode ? '#34495E' : '#dee2e6';
      ctx.lineWidth = 1;
      for (let i = 0; i <= canvas.width; i += 50) {
        ctx.globalAlpha = i % 200 === 0 ? 0.3 : 0.15;
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 0; i <= canvas.height; i += 50) {
        ctx.globalAlpha = i % 200 === 0 ? 0.3 : 0.15;
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Center crosshair
    ctx.strokeStyle = '#4dabf7';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 20, canvas.height / 2);
    ctx.lineTo(canvas.width / 2 + 20, canvas.height / 2);
    ctx.moveTo(canvas.width / 2, canvas.height / 2 - 20);
    ctx.lineTo(canvas.width / 2, canvas.height / 2 + 20);
    ctx.stroke();
    ctx.setLineDash([]);

    // Drawings
    drawings.forEach(line => {
      ctx.strokeStyle = line.color;
      ctx.lineWidth = line.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(line.from.x, line.from.y);
      ctx.lineTo(line.to.x, line.to.y);
      ctx.stroke();
    });

    // Sprite - Tobi the Bear (Pictoblox Mascot)
    if (spriteVisible) {
      ctx.save();
      ctx.translate(spritePosition.x, spritePosition.y);
      ctx.rotate((spriteRotation * Math.PI) / 180);
      ctx.scale(spriteSize, spriteSize);

      // Shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
      ctx.shadowBlur = 15;
      ctx.shadowOffsetY = 10;

      // Ears
      ctx.fillStyle = '#FF8C00'; // Orange Bear
      ctx.beginPath();
      ctx.arc(-25, -25, 12, 0, Math.PI * 2); // Left Ear
      ctx.arc(25, -25, 12, 0, Math.PI * 2); // Right Ear
      ctx.fill();

      // Inner Ears
      ctx.fillStyle = '#FFCC80';
      ctx.beginPath();
      ctx.arc(-25, -25, 6, 0, Math.PI * 2);
      ctx.arc(25, -25, 6, 0, Math.PI * 2);
      ctx.fill();

      // Head
      ctx.fillStyle = '#FF8C00';
      ctx.beginPath();
      ctx.arc(0, 0, 40, 0, Math.PI * 2);
      ctx.fill();

      // Snout
      ctx.fillStyle = '#FFCC80';
      ctx.beginPath();
      ctx.ellipse(0, 10, 18, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      // Nose
      ctx.fillStyle = '#3E2723';
      ctx.beginPath();
      ctx.ellipse(0, 6, 6, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Mouth
      ctx.strokeStyle = '#3E2723';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 10);
      ctx.lineTo(0, 18);
      ctx.moveTo(0, 18);
      ctx.quadraticCurveTo(-5, 22, -8, 18);
      ctx.moveTo(0, 18);
      ctx.quadraticCurveTo(5, 22, 8, 18);
      ctx.stroke();

      // Eyes
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.ellipse(-12, -10, 8, 10, 0, 0, Math.PI * 2);
      ctx.ellipse(12, -10, 8, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Pupils
      ctx.fillStyle = 'black';
      ctx.beginPath();
      ctx.arc(-12, -10, 4, 0, Math.PI * 2);
      ctx.arc(12, -10, 4, 0, Math.PI * 2);
      ctx.fill();

      // Shine in eyes
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(-10, -12, 2, 0, Math.PI * 2);
      ctx.arc(14, -12, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Speech bubble (Keep existing logic)
      if (speech.text) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';

        const bubbleX = spritePosition.x + 50;
        const bubbleY = spritePosition.y - 80;
        const bubbleWidth = Math.max(120, speech.text.length * 10);
        const bubbleHeight = 50;

        const bubbleGradient = ctx.createLinearGradient(bubbleX, bubbleY, bubbleX, bubbleY + bubbleHeight);
        bubbleGradient.addColorStop(0, speech.type === 'think' ? '#E3F2FD' : '#FFFFFF');
        bubbleGradient.addColorStop(1, speech.type === 'think' ? '#BBDEFB' : '#F5F5F5');
        ctx.fillStyle = bubbleGradient;

        ctx.strokeStyle = '#42A5F5';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(bubbleX, bubbleY, bubbleWidth, bubbleHeight, 10);
        ctx.fill();
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(speech.text, bubbleX + bubbleWidth / 2, bubbleY + bubbleHeight / 2);
      }
    }
  }, [spritePosition, spriteRotation, spriteSize, spriteVisible, isDarkMode, speech, drawings, showGrid]);

  // Run blocks
  const runBlocks = async () => {
    if (blocks.length === 0) return;
    setIsRunning(true);

    let currentPos = { ...spritePosition };
    let currentRotation = spriteRotation;
    let currentSize = spriteSize;
    let currentVisible = spriteVisible;
    let isPenDown = penDown;
    let currentPenColor = penColor;
    let currentDrawings = [...drawings];

    const executeBlock = async (block) => {
      await new Promise(resolve => setTimeout(resolve, 300));
      let lastPos = { ...currentPos };

      switch (block.action) {
        case 'move':
          const radians = (currentRotation * Math.PI) / 180;
          currentPos.x += Math.cos(radians) * block.value;
          currentPos.y += Math.sin(radians) * block.value;
          if (isPenDown) {
            currentDrawings.push({ from: lastPos, to: { ...currentPos }, color: currentPenColor, width: 3 });
            setDrawings([...currentDrawings]);
          }
          setSpritePosition({ ...currentPos });
          break;
        case 'turn':
          currentRotation += block.value;
          setSpriteRotation(currentRotation);
          break;
        case 'point':
          currentRotation = block.value;
          setSpriteRotation(currentRotation);
          break;
        case 'goto':
          lastPos = { ...currentPos };
          currentPos = { x: 400 + block.value.x, y: 250 - block.value.y };
          if (isPenDown) {
            currentDrawings.push({ from: lastPos, to: { ...currentPos }, color: currentPenColor, width: 3 });
            setDrawings([...currentDrawings]);
          }
          setSpritePosition(currentPos);
          break;
        case 'gotoRandom':
          lastPos = { ...currentPos };
          currentPos = { x: Math.random() * 600 + 100, y: Math.random() * 300 + 100 };
          if (isPenDown) {
            currentDrawings.push({ from: lastPos, to: { ...currentPos }, color: currentPenColor, width: 3 });
            setDrawings([...currentDrawings]);
          }
          setSpritePosition(currentPos);
          break;
        case 'changeX':
          lastPos = { ...currentPos };
          currentPos.x += block.value;
          if (isPenDown) {
            currentDrawings.push({ from: lastPos, to: { ...currentPos }, color: currentPenColor, width: 3 });
            setDrawings([...currentDrawings]);
          }
          setSpritePosition({ ...currentPos });
          break;
        case 'changeY':
          lastPos = { ...currentPos };
          currentPos.y -= block.value;
          if (isPenDown) {
            currentDrawings.push({ from: lastPos, to: { ...currentPos }, color: currentPenColor, width: 3 });
            setDrawings([...currentDrawings]);
          }
          setSpritePosition({ ...currentPos });
          break;
        case 'say':
        case 'think':
          setSpeech({ text: block.value, type: block.action });
          await new Promise(resolve => setTimeout(resolve, block.duration || 2000));
          setSpeech({ text: '', type: '' });
          break;
        case 'show':
          currentVisible = true;
          setSpriteVisible(true);
          break;
        case 'hide':
          currentVisible = false;
          setSpriteVisible(false);
          break;
        case 'changeSize':
          currentSize = Math.max(0.2, Math.min(3, currentSize + (block.value / 100)));
          setSpriteSize(currentSize);
          break;
        case 'playSound':
          try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            const sounds = {
              meow: { freq: 440, duration: 0.3, type: 'sine' },
              pop: { freq: 800, duration: 0.1, type: 'square' },
              beep: { freq: 600, duration: 0.2, type: 'triangle' }
            };
            const sound = sounds[block.value] || sounds.beep;
            oscillator.type = sound.type;
            oscillator.frequency.setValueAtTime(sound.freq, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.6, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + sound.duration);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + sound.duration);
            await new Promise(resolve => setTimeout(resolve, sound.duration * 1000));
          } catch (error) {
            console.log('Sound error', error);
          }
          break;
        case 'wait':
          await new Promise(resolve => setTimeout(resolve, block.value));
          break;
        case 'penDown':
          isPenDown = true;
          setPenDown(true);
          break;
        case 'penUp':
          isPenDown = false;
          setPenDown(false);
          break;
        case 'setPenColor':
          currentPenColor = block.value;
          setPenColor(block.value);
          break;
        case 'clearPen':
          currentDrawings = [];
          setDrawings([]);
          break;
        default:
          break;
      }
    };

    for (let block of blocks) {
      if (block.action === 'repeat') {
        const repeatCount = block.value || 10;
        const repeatBlocks = blocks.slice(blocks.indexOf(block) + 1);
        for (let r = 0; r < repeatCount; r++) {
          for (const repeatBlock of repeatBlocks) {
            if (repeatBlock.action !== 'repeat') {
              await executeBlock(repeatBlock);
            }
          }
        }
        break;
      } else {
        await executeBlock(block);
      }
    }

    setIsRunning(false);
  };

  // Drag and drop
  const handleDragStart = (e, block, fromPalette = true) => {
    setDraggedBlock({ ...block, fromPalette });
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('text/plain', JSON.stringify(block));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleDropOnProgram = (e) => {
    e.preventDefault();
    if (draggedBlock) {
      const newBlock = { ...draggedBlock, uniqueId: Date.now() + Math.random() };
      setBlocks([...blocks, newBlock]);
      setDraggedBlock(null);
    }
  };

  const removeBlock = (blockId) => {
    setBlocks(blocks.filter(b => b.uniqueId !== blockId));
  };

  return (
    <div style={{ height: '100vh', display: 'flex', overflow: 'hidden', background: isDarkMode ? '#0f0f1e' : '#f0f0f0', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      <style>{styles}</style>

      {/* LEFT SIDEBAR - CATEGORIES AND BLOCKS */}
      <div style={{
        width: '280px',
        background: isDarkMode ? '#1a1a2e' : '#ffffff',
        borderRight: `1px solid ${isDarkMode ? '#34495e' : '#e0e0e0'}`,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: `2px 0 8px rgba(0, 0, 0, 0.1)`,
        zIndex: 100
      }}>
        {/* Header - Pictoblox Style */}
        <div style={{
          padding: '0',
          background: '#F9F9F9',
          color: '#333',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          borderBottom: '1px solid #E0E0E0'
        }}>
          <div style={{ padding: '10px', fontWeight: 'bold', color: '#4C1F7A' }}>Code</div>
        </div>

        {/* Category Buttons - Scratch/Pictoblox Style */}
        <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px', overflowY: 'auto', flex: 1 }}>
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px',
                cursor: 'pointer',
                borderRadius: '4px',
                background: selectedCategory === cat.id ? '#E6F0FF' : 'transparent',
              }}
            >
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: cat.color,
                border: '1px solid rgba(0,0,0,0.1)'
              }} />
              <span style={{ fontSize: '12px', fontWeight: '500', color: '#575E75' }}>{cat.label}</span>
            </div>
          ))}
        </div>

        {/* Extensions Button */}
        <div style={{ padding: '12px', borderTop: '1px solid #E0E0E0' }}>
          <button
            onClick={() => setShowExtensions(true)}
            style={{
              width: '100%',
              background: '#4C1F7A',
              color: 'white',
              border: 'none',
              padding: '10px',
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontWeight: 'bold',
              fontSize: '13px'
            }}
          >
            <span style={{ fontSize: '18px', fontWeight: 'bold' }}>+</span>
            Add Extension
          </button>
        </div>

        {/* Available Blocks */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
          <div style={{
            fontSize: '11px',
            fontWeight: '600',
            color: isDarkMode ? '#888' : '#666',
            paddingBottom: '8px',
            marginBottom: '8px',
            borderBottom: `1px solid ${isDarkMode ? '#34495e' : '#e0e0e0'}`
          }}>
            AVAILABLE
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {currentBlocks.map((block) => {
              const catColor = categories.find(c => c.id === selectedCategory)?.color || '#999';
              return (
                <div
                  key={block.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, block, true)}
                  style={{
                    background: catColor,
                    color: 'white',
                    padding: '9px 12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: '500',
                    cursor: 'grab',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.2s',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
                  }}
                >
                  {/* Scratch Block Shape */}
                  <div style={{
                    width: '10px',
                    height: '4px',
                    background: 'rgba(0,0,0,0.1)',
                    position: 'absolute',
                    top: '-4px',
                    left: '12px',
                    borderTopLeftRadius: '2px',
                    borderTopRightRadius: '2px'
                  }} />
                  {block.label}
                  <div style={{
                    width: '10px',
                    height: '4px',
                    background: catColor,
                    position: 'absolute',
                    bottom: '-4px',
                    left: '12px',
                    borderBottomLeftRadius: '2px',
                    borderBottomRightRadius: '2px',
                    zIndex: 10
                  }} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CENTER CANVAS */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
      }}>
        {/* Header - Pictoblox Purple */}
        <div style={{
          height: '48px',
          background: '#4C1F7A', // Pictoblox Purple
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingLeft: '16px',
          paddingRight: '16px',
          zIndex: 200,
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              onClick={() => navigate('/')}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                color: 'white',
                padding: '8px 14px',
                borderRadius: '6px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontWeight: '600',
                fontSize: '13px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.3)'}
              onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
            >
              <ArrowLeft size={16} />
              Back
            </button>
            <div style={{ fontSize: '18px', color: 'white', fontWeight: 'bold', fontFamily: 'Helvetica, Arial, sans-serif' }}>
              PictoBlox
            </div>

            {/* Menu Bar */}
            <div style={{ display: 'flex', gap: '16px', marginLeft: '20px', fontSize: '13px', fontWeight: '500', color: 'white' }}>
              <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{ width: '24px', height: '24px', background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: '#4C1F7A', fontSize: '10px' }}>🌐</span>
                </div>
              </div>
              <span style={{ cursor: 'pointer' }}>File</span>
              <span style={{ cursor: 'pointer' }}>Edit</span>
              <span style={{ cursor: 'pointer' }}>Tutorials</span>

              {/* Board Selection */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(255,255,255,0.2)',
                padding: '4px 8px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}>
                <span>Board:</span>
                <select
                  value={selectedBoard}
                  onChange={(e) => setSelectedBoard(e.target.value)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'white',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    outline: 'none'
                  }}
                >
                  <option value="evive" style={{ color: 'black' }}>evive</option>
                  <option value="arduino" style={{ color: 'black' }}>Arduino Uno</option>
                  <option value="quarky" style={{ color: 'black' }}>Quarky</option>
                  <option value="esp32" style={{ color: 'black' }}>ESP32</option>
                </select>
              </div>

              <span style={{ cursor: 'pointer' }}>Connect</span>
            </div>
          </div>

          {/* Mode Toggle */}
          <div style={{
            display: 'flex',
            background: 'rgba(0,0,0,0.2)',
            borderRadius: '20px',
            padding: '2px',
            marginRight: '20px'
          }}>
            <button
              onClick={() => setMode('stage')}
              style={{
                background: mode === 'stage' ? '#FF8C00' : 'transparent',
                color: 'white',
                border: 'none',
                padding: '6px 16px',
                borderRadius: '18px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '12px',
                transition: 'all 0.2s'
              }}
            >
              Stage
            </button>
            <button
              onClick={() => setMode('upload')}
              style={{
                background: mode === 'upload' ? '#FF8C00' : 'transparent',
                color: 'white',
                border: 'none',
                padding: '6px 16px',
                borderRadius: '18px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '12px',
                transition: 'all 0.2s'
              }}
            >
              Upload
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input
              type="text"
              placeholder="Project Name"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: 'white',
                padding: '8px 12px',
                borderRadius: '6px',
                fontSize: '12px',
                outline: 'none',
                width: '160px'
              }}
              onFocus={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
              onBlur={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.15)'}
            />
            <button
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                color: 'white',
                padding: '8px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.3)'}
              onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
            >
              <Save size={16} />
            </button>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                color: 'white',
                padding: '8px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.3)'}
              onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>

        {/* Tabs for Block/Python */}
        <div style={{ display: 'flex', background: '#E0E0E0', padding: '0 16px' }}>
          <button
            onClick={() => setActiveTab('block')}
            style={{
              padding: '8px 24px',
              background: activeTab === 'block' ? (isDarkMode ? '#0f0f1e' : '#e8e8e8') : 'transparent',
              border: 'none',
              borderTopLeftRadius: '8px',
              borderTopRightRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              color: activeTab === 'block' ? '#4C1F7A' : '#666',
              position: 'relative',
              top: '1px'
            }}
          >
            Block
          </button>
          <button
            onClick={() => setActiveTab('python')}
            style={{
              padding: '8px 24px',
              background: activeTab === 'python' ? (isDarkMode ? '#0f0f1e' : '#e8e8e8') : 'transparent',
              border: 'none',
              borderTopLeftRadius: '8px',
              borderTopRightRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              color: activeTab === 'python' ? '#4C1F7A' : '#666',
              position: 'relative',
              top: '1px'
            }}
          >
            Python
          </button>
        </div>

        {/* Canvas Area */}
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          position: 'relative',
          background: isDarkMode ? '#0f0f1e' : '#e8e8e8'
        }}>
          {activeTab === 'block' ? (
            <>
              {/* Control Buttons */}
              <div style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                zIndex: 50
              }}>
                {[
                  { icon: RotateCcw, onClick: () => resetSprite(), title: 'Reset' },
                  { icon: Home, onClick: () => goToHome(), title: 'Home' },
                  { icon: ZoomOut, onClick: () => zoomOut(), title: 'Zoom Out' },
                  { icon: ZoomIn, onClick: () => zoomIn(), title: 'Zoom In' },
                  { icon: Maximize2, onClick: () => toggleFullscreen(), title: 'Fullscreen' }
                ].map((btn, i) => {
                  const Icon = btn.icon;
                  return (
                    <button
                      key={i}
                      onClick={btn.onClick}
                      title={btn.title}
                      style={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        border: '1px solid rgba(0, 0, 0, 0.1)',
                        color: '#333',
                        padding: '10px',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s',
                        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)'
                      }}
                      onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    >
                      <Icon size={16} />
                    </button>
                  );
                })}
              </div>

              <canvas
                ref={canvasRef}
                width={800}
                height={500}
                style={{
                  background: 'white',
                  border: '3px solid #ddd',
                  borderRadius: '12px',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                  transform: `scale(${canvasZoom})`,
                  transition: 'transform 0.3s ease',
                  pointerEvents: 'none'
                }}
              />

              {isRunning && (
                <div style={{
                  position: 'absolute',
                  bottom: '40px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  padding: '12px 24px',
                  borderRadius: '20px',
                  fontWeight: 'bold',
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 8px 24px rgba(16, 185, 129, 0.4)',
                  animation: 'pulse 1s ease-in-out infinite',
                  zIndex: 1000,
                  pointerEvents: 'none'
                }}>
                  <div style={{
                    width: '10px',
                    height: '10px',
                    background: 'white',
                    borderRadius: '50%',
                    animation: 'pulse 0.5s ease-in-out infinite'
                  }} />
                  Running...
                </div>
              )}
            </>
          ) : (
            <div style={{
              width: '100%',
              height: '100%',
              background: '#1E1E1E',
              borderRadius: '12px',
              padding: '24px',
              color: '#D4D4D4',
              fontFamily: 'Consolas, monospace',
              fontSize: '14px',
              overflow: 'auto',
              border: '1px solid #333'
            }}>
              <div style={{ color: '#6A9955' }}># Python Code generated from Blocks</div>
              <div style={{ color: '#569CD6' }}>import</div> <div style={{ color: '#D4D4D4', display: 'inline' }}>sprite</div>
              <br /><br />
              <div style={{ color: '#569CD6' }}>def</div> <div style={{ color: '#DCDCAA', display: 'inline' }}>run</div>():<br />
              &nbsp;&nbsp;sprite.<div style={{ color: '#DCDCAA', display: 'inline' }}>set_position</div>(0, 0)<br />
              {blocks.map((block, i) => (
                <div key={i}>
                  &nbsp;&nbsp;
                  {block.action === 'move' && <span>sprite.<span style={{ color: '#DCDCAA' }}>move</span>({block.value})</span>}
                  {block.action === 'turn' && <span>sprite.<span style={{ color: '#DCDCAA' }}>turn</span>({block.value})</span>}
                  {block.action === 'say' && <span>sprite.<span style={{ color: '#DCDCAA' }}>say</span>("{block.value}")</span>}
                  {/* Add more mappings as needed */}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT SIDEBAR - MY SCRIPTS */}
      <div style={{
        width: '280px',
        background: isDarkMode ? '#1a1a2e' : '#ffffff',
        borderLeft: `1px solid ${isDarkMode ? '#34495e' : '#e0e0e0'}`,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: `-2px 0 8px rgba(0, 0, 0, 0.1)`,
        zIndex: 100
      }}>
        {/* Header */}
        <div style={{
          padding: '16px',
          background: isDarkMode ? '#0f0f1e' : '#f9f9f9',
          borderBottom: `1px solid ${isDarkMode ? '#34495e' : '#e0e0e0'}`
        }}>
          <h3 style={{
            fontSize: '16px',
            fontWeight: 'bold',
            color: isDarkMode ? '#ffffff' : '#333',
            margin: 0
          }}>
            My Scripts
          </h3>
          <p style={{
            fontSize: '12px',
            color: isDarkMode ? '#888' : '#666',
            margin: '6px 0 0 0'
          }}>
            {blocks.length} block{blocks.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Blocks List */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '12px'
          }}
          onDragOver={handleDragOver}
          onDrop={handleDropOnProgram}
        >
          {blocks.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px 12px',
              color: isDarkMode ? '#888' : '#999',
              fontSize: '12px'
            }}>
              <div style={{ fontSize: '40px', marginBottom: '12px' }}>📦</div>
              <p>Drag blocks from<br />the left panel here</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {blocks.map((block, index) => {
                const cat = categories.find(c => allBlocks[c.id]?.some(b => b.id === block.id));
                const catColor = cat?.color || '#999';
                return (
                  <div
                    key={block.uniqueId}
                    draggable
                    onDragStart={(e) => handleDragStart(e, block, false)}
                    style={{
                      background: catColor,
                      padding: '10px 12px',
                      borderRadius: '6px',
                      color: 'white',
                      fontSize: '12px',
                      fontWeight: '500',
                      cursor: 'grab',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                      transition: 'all 0.2s',
                      userSelect: 'none'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: 1, minWidth: 0 }}>
                      <span style={{
                        background: 'rgba(255, 255, 255, 0.3)',
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '11px',
                        fontWeight: 'bold',
                        flexShrink: 0
                      }}>
                        {index + 1}
                      </span>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {/* Scratch Block Shape in Workspace */}
                        <div style={{
                          width: '10px',
                          height: '4px',
                          background: 'rgba(0,0,0,0.1)',
                          position: 'absolute',
                          top: '-4px',
                          left: '12px',
                          borderTopLeftRadius: '2px',
                          borderTopRightRadius: '2px'
                        }} />
                        {block.label}
                        <div style={{
                          width: '10px',
                          height: '4px',
                          background: catColor,
                          position: 'absolute',
                          bottom: '-4px',
                          left: '12px',
                          borderBottomLeftRadius: '2px',
                          borderBottomRightRadius: '2px',
                          zIndex: 10
                        }} />
                      </span>
                    </div>
                    <button
                      onClick={() => removeBlock(block.uniqueId)}
                      style={{
                        background: 'rgba(255, 255, 255, 0.2)',
                        border: 'none',
                        color: 'white',
                        padding: '2px 6px',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        fontSize: '11px',
                        transition: 'all 0.2s',
                        flexShrink: 0
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = 'rgba(255, 255, 255, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                      }}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Control Buttons */}
        <div style={{
          padding: '12px',
          borderTop: `1px solid ${isDarkMode ? '#34495e' : '#e0e0e0'}`,
          display: 'flex',
          gap: '8px'
        }}>
          {!isRunning ? (
            <button
              onClick={runBlocks}
              disabled={blocks.length === 0}
              style={{
                flex: 1,
                background: blocks.length === 0 ? '#ccc' : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                border: 'none',
                color: 'white',
                padding: '10px',
                borderRadius: '6px',
                cursor: blocks.length === 0 ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
                fontSize: '13px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                if (blocks.length > 0) e.target.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                if (blocks.length > 0) e.target.style.transform = 'scale(1)';
              }}
            >
              ▶ Run
            </button>
          ) : (
            <button
              onClick={() => setIsRunning(false)}
              style={{
                flex: 1,
                background: '#ef4444',
                border: 'none',
                color: 'white',
                padding: '10px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '13px'
              }}
            >
              ⏹ Stop
            </button>
          )}
        </div>
      </div>

      {/* Extensions Modal */}
      {
        showExtensions && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{
              background: 'white',
              width: '800px',
              height: '600px',
              borderRadius: '12px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}>
              <div style={{
                padding: '16px 24px',
                borderBottom: '1px solid #E0E0E0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <h2 style={{ margin: 0, color: '#4C1F7A' }}>Choose an Extension</h2>
                <button
                  onClick={() => setShowExtensions(false)}
                  style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#666' }}
                >
                  ✕
                </button>
              </div>
              <div style={{ padding: '24px', overflowY: 'auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                {[
                  { title: 'Face Detection', color: '#FFAB19', icon: '👤' },
                  { title: 'Object Detection', color: '#4C97FF', icon: '📦' },
                  { title: 'Human Body Detection', color: '#9966FF', icon: '🏃' },
                  { title: 'Text to Speech', color: '#0FBD8C', icon: '🗣️' },
                  { title: 'Translate', color: '#5CB1D6', icon: '🌐' },
                  { title: 'Music', color: '#CF63CF', icon: '🎵' },
                  { title: 'Pen', color: '#0FBD8C', icon: '✏️' },
                  { title: 'Video Sensing', color: '#5CB1D6', icon: '📹' },
                ].map((ext, i) => (
                  <div key={i} style={{
                    border: '1px solid #E0E0E0',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'transform 0.2s',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <div style={{ height: '100px', background: ext.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', color: 'white' }}>
                      {ext.icon}
                    </div>
                    <div style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#333' }}>
                      {ext.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      }
    </div >
  );
};

export default JuniorBlocksExact;
