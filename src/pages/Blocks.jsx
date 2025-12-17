import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Play, Square, RotateCcw, Plus, Trash2, Save, Settings,
  Moon, Sun, Copy, Upload, Download, Maximize2, ZoomIn, ZoomOut,
  GripVertical, Search, Globe, Folder, FileText, Monitor, Share2
} from 'lucide-react';
import {
  getTheme, getHeaderStyle, getCanvasStyle, getSidebarStyle,
  getCategoryColor, getGradientStyle
} from '../theme';

import BlockRenderer from '../components/BlockRenderer';
import ExtensionsModal from '../components/ExtensionsModal';
import BoardModal from '../components/BoardModal';
import ConnectModal from '../components/ConnectModal';

const Blocks = () => {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  // -- State --
  const [sprites, setSprites] = useState([
    {
      id: 1,
      name: 'Tobi',
      x: 0, // Center of stage (0,0)
      y: 0,
      rotation: 90,
      size: 100,
      visible: true,
      currentCostume: 1,
      costumes: [{ id: 1, name: 'costume1', color: '#FF6B6B' }, { id: 2, name: 'costume2', color: '#4C97FF' }],
      sounds: [{ id: 1, name: 'Meow', duration: 0.8 }],
      blocks: [],
    }
  ]);
  const [backdrops, setBackdrops] = useState([
    { id: 1, name: 'backdrop1', color: '#ffffff', image: null }
  ]);
  const [selectedBackdropId, setSelectedBackdropId] = useState(1);
  const [selectedSpriteId, setSelectedSpriteId] = useState(1);
  const [variables, setVariables] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('motion');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('code'); // code, costumes, sounds
  const [isExtensionsOpen, setIsExtensionsOpen] = useState(false);
  const [isBoardModalOpen, setIsBoardModalOpen] = useState(false);
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  // Execution state
  const [speech, setSpeech] = useState({});
  const [drawings, setDrawings] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [draggedBlock, setDraggedBlock] = useState(null);

  const selectedSprite = sprites.find(s => s.id === selectedSpriteId);
  const currentTheme = getTheme(isDarkMode);

  // -- Constants --
  const STAGE_WIDTH = 480;
  const STAGE_HEIGHT = 360;

  const [categories, setCategories] = useState([
    { id: 'motion', icon: '🔵', color: '#4C97FF', label: 'Motion' },
    { id: 'looks', icon: '🟣', color: '#9966FF', label: 'Looks' },
    { id: 'sound', icon: '🔊', color: '#CF63CF', label: 'Sound' },
    { id: 'events', icon: '🟡', color: '#FFBF00', label: 'Events' },
    { id: 'control', icon: '🟠', color: '#FFAB19', label: 'Control' },
    { id: 'sensing', icon: '💠', color: '#5CB1D6', label: 'Sensing' },
    { id: 'operators', icon: '🟢', color: '#59C059', label: 'Operators' },
    { id: 'variables', icon: '🟧', color: '#FF8C1A', label: 'Variables' },
    { id: 'myblocks', icon: '🟥', color: '#FF6680', label: 'My Blocks' },
  ]);

  const [blockDefinitions, setBlockDefinitions] = useState({
    motion: [
      { id: 'move-10', label: 'move 10 steps', value: 10, action: 'move' },
      { id: 'turn-right-15', label: 'turn ↻ 15 degrees', value: 15, action: 'turn' },
      { id: 'turn-left-15', label: 'turn ↺ 15 degrees', value: -15, action: 'turn' },
      { id: 'point-90', label: 'point in direction 90', value: 90, action: 'point' },
      { id: 'point-mouse', label: 'point towards mouse-pointer', action: 'pointToMouse' },
      { id: 'goto-xy', label: 'go to x: 0 y: 0', value: { x: 0, y: 0 }, action: 'goto' },
      { id: 'goto-random', label: 'go to random position', action: 'gotoRandom' },
      { id: 'glide-1', label: 'glide 1 secs to random position', value: 1000, action: 'glide' },
      { id: 'change-x-10', label: 'change x by 10', value: 10, action: 'changeX' },
      { id: 'set-x-0', label: 'set x to 0', value: 0, action: 'setX' },
      { id: 'change-y-10', label: 'change y by 10', value: 10, action: 'changeY' },
      { id: 'set-y-0', label: 'set y to 0', value: 0, action: 'setY' },
      { id: 'bounce', label: 'if on edge, bounce', action: 'bounce' },
      { id: 'set-rotation', label: 'set rotation style left-right', action: 'setRotationStyle' },
    ],
    looks: [
      { id: 'say-hello-2', label: 'say Hello! for 2 seconds', value: 'Hello!', duration: 2000, action: 'say' },
      { id: 'say-hello', label: 'say Hello!', value: 'Hello!', action: 'sayForever' },
      { id: 'think-hmm-2', label: 'think Hmm... for 2 seconds', value: 'Hmm...', duration: 2000, action: 'think' },
      { id: 'think-hmm', label: 'think Hmm...', value: 'Hmm...', action: 'thinkForever' },
      { id: 'show', label: 'show', action: 'show' },
      { id: 'hide', label: 'hide', action: 'hide' },
      { id: 'switch-costume', label: 'switch costume to costume1', action: 'switchCostume' },
      { id: 'next-costume', label: 'next costume', action: 'nextCostume' },
      { id: 'switch-backdrop', label: 'switch backdrop to backdrop1', action: 'switchBackdrop' },
      { id: 'change-size-10', label: 'change size by 10', value: 10, action: 'changeSize' },
      { id: 'set-size-100', label: 'set size to 100%', value: 100, action: 'setSize' },
    ],
    sound: [
      { id: 'play-meow', label: 'start sound Meow', value: 'meow', action: 'startSound' },
      { id: 'play-meow-wait', label: 'play sound Meow until done', value: 'meow', action: 'playSoundWait' },
      { id: 'stop-sounds', label: 'stop all sounds', action: 'stopSounds' },
      { id: 'change-vol', label: 'change volume by -10', value: -10, action: 'changeVolume' },
      { id: 'set-vol', label: 'set volume to 100%', value: 100, action: 'setVolume' },
    ],
    events: [
      { id: 'when-flag', label: 'when 🚩 clicked', action: 'whenFlag', isEvent: true, shape: 'hat' },
      { id: 'when-key-space', label: 'when space key pressed', value: ' ', action: 'whenKey', isEvent: true, shape: 'hat' },
      { id: 'when-sprite-clicked', label: 'when this sprite clicked', action: 'whenClicked', isEvent: true, shape: 'hat' },
      { id: 'when-backdrop', label: 'when backdrop switches to backdrop1', action: 'whenBackdrop', isEvent: true, shape: 'hat' },
      { id: 'broadcast', label: 'broadcast message1', value: 'message1', action: 'broadcast' },
      { id: 'broadcast-wait', label: 'broadcast message1 and wait', value: 'message1', action: 'broadcastWait' },
      { id: 'when-receive', label: 'when I receive message1', value: 'message1', action: 'whenReceive', isEvent: true, shape: 'hat' },
    ],
    control: [
      { id: 'wait-1', label: 'wait 1 seconds', value: 1000, action: 'wait' },
      { id: 'repeat-10', label: 'repeat 10', value: 10, action: 'repeat', isContainer: true, shape: 'c-block' },
      { id: 'forever', label: 'forever', action: 'forever', isContainer: true, shape: 'c-block' },
      { id: 'if-then', label: 'if < > then', action: 'if', isContainer: true, shape: 'c-block' },
      { id: 'if-else', label: 'if < > then ... else', action: 'ifElse', isContainer: true, shape: 'e-block' },
      { id: 'wait-until', label: 'wait until < >', action: 'waitUntil' },
      { id: 'repeat-until', label: 'repeat until < >', action: 'repeatUntil', isContainer: true, shape: 'c-block' },
      { id: 'stop-all', label: 'stop all', action: 'stopAll', shape: 'cap' },
      { id: 'create-clone', label: 'create clone of myself', action: 'createClone' },
    ],
    sensing: [
      { id: 'touching-mouse', label: 'touching mouse-pointer?', action: 'touchingMouse', isBoolean: true },
      { id: 'touching-color', label: 'touching color?', action: 'touchingColor', isBoolean: true },
      { id: 'dist-to', label: 'distance to mouse-pointer', action: 'distanceTo', isValue: true },
      { id: 'ask-wait', label: 'ask "What\'s your name?" and wait', value: "What's your name?", action: 'askWait' },
      { id: 'answer', label: 'answer', action: 'getAnswer', isValue: true },
      { id: 'key-pressed', label: 'key space pressed?', value: ' ', action: 'keyPressed', isBoolean: true },
      { id: 'mouse-down', label: 'mouse down?', action: 'mouseDown', isBoolean: true },
      { id: 'mouse-x', label: 'mouse x', action: 'mouseX', isValue: true },
      { id: 'mouse-y', label: 'mouse y', action: 'mouseY', isValue: true },
      { id: 'set-drag', label: 'set drag mode draggable', action: 'setDragMode' },
      { id: 'loudness', label: 'loudness', action: 'getLoudness', isValue: true },
      { id: 'timer', label: 'timer', action: 'getTimer', isValue: true },
      { id: 'reset-timer', label: 'reset timer', action: 'resetTimer' },
      { id: 'current-year', label: 'current year', value: 'year', action: 'currentDate', isValue: true },
      { id: 'days-since', label: 'days since 2000', action: 'daysSince2000', isValue: true },
      { id: 'username', label: 'username', action: 'getUsername', isValue: true },
    ],
    operators: [
      { id: 'add', label: '( ) + ( )', value: { a: 0, b: 0 }, action: 'add', isValue: true },
      { id: 'subtract', label: '( ) - ( )', value: { a: 0, b: 0 }, action: 'subtract', isValue: true },
      { id: 'multiply', label: '( ) * ( )', value: { a: 0, b: 0 }, action: 'multiply', isValue: true },
      { id: 'divide', label: '( ) / ( )', value: { a: 0, b: 0 }, action: 'divide', isValue: true },
      { id: 'random', label: 'pick random 1 to 10', value: { min: 1, max: 10 }, action: 'random', isValue: true },
      { id: 'gt', label: '( ) > 50', value: { a: 0, b: 50 }, action: 'greaterThan', isBoolean: true },
      { id: 'lt', label: '( ) < 50', value: { a: 0, b: 50 }, action: 'lessThan', isBoolean: true },
      { id: 'equals', label: '( ) = 50', value: { a: 0, b: 50 }, action: 'equals', isBoolean: true },
      { id: 'and', label: '< > and < >', action: 'and', isBoolean: true },
      { id: 'or', label: '< > or < >', action: 'or', isBoolean: true },
      { id: 'not', label: 'not < >', action: 'not', isBoolean: true },
      { id: 'join', label: 'join "apple" "banana"', value: { a: 'apple', b: 'banana' }, action: 'join', isValue: true },
      { id: 'letter', label: 'letter 1 of "apple"', value: { i: 1, s: 'apple' }, action: 'letterOf', isValue: true },
      { id: 'length', label: 'length of "apple"', value: 'apple', action: 'lengthOf', isValue: true },
      { id: 'contains', label: '"apple" contains "a"?', value: { s: 'apple', sub: 'a' }, action: 'contains', isBoolean: true },
      { id: 'mod', label: '( ) mod ( )', value: { a: 0, b: 0 }, action: 'mod', isValue: true },
      { id: 'round', label: 'round ( )', value: 0, action: 'round', isValue: true },
      { id: 'math-op', label: 'abs of ( )', value: { op: 'abs', n: 0 }, action: 'mathOp', isValue: true },
    ],
    variables: [
      { id: 'make-var', label: 'Make a Variable', action: 'makeVariable', isButton: true },
      { id: 'set-var', label: 'set my variable to 0', value: 0, action: 'setVariable', requiresVariable: true },
      { id: 'change-var', label: 'change my variable by 1', value: 1, action: 'changeVariable', requiresVariable: true },
      { id: 'show-var', label: 'show variable my variable', action: 'showVariable', requiresVariable: true },
      { id: 'hide-var', label: 'hide variable my variable', action: 'hideVariable', requiresVariable: true },
    ],
    myblocks: [
      { id: 'make-block', label: 'Make a Block', action: 'makeBlock', isButton: true },
    ],
  });

  const currentBlocks = blockDefinitions[selectedCategory] || [];

  // -- Effects --

  // Track mouse
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      // Convert to Scratch coordinates (center is 0,0)
      const x = e.clientX - rect.left - STAGE_WIDTH / 2;
      const y = -(e.clientY - rect.top - STAGE_HEIGHT / 2);
      setMousePos({ x, y });
    };
    canvas.addEventListener('mousemove', handleMouseMove);
    return () => canvas.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Render Stage
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    const currentBackdrop = backdrops.find(b => b.id === selectedBackdropId) || backdrops[0];
    ctx.fillStyle = currentBackdrop.color || '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Sprites
    sprites.forEach(sprite => {
      if (!sprite.visible) return;
      ctx.save();
      // Convert Scratch coords to Canvas coords
      const canvasX = sprite.x + STAGE_WIDTH / 2;
      const canvasY = STAGE_HEIGHT / 2 - sprite.y;

      ctx.translate(canvasX, canvasY);
      ctx.rotate((90 - sprite.rotation) * Math.PI / 180); // Scratch 0 is up, Canvas 0 is right. Scratch 90 is right.
      ctx.scale(sprite.size / 100, sprite.size / 100);

      // Draw Sprite (Simple Tobi placeholder)
      const costume = sprite.costumes?.find(c => c.id === sprite.currentCostume);
      ctx.fillStyle = costume ? costume.color : (sprite.id === selectedSpriteId ? '#FF6B6B' : '#FFA07A');
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fill();

      // Direction indicator
      ctx.strokeStyle = '#000';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -20); // Pointing "up" in local coords (which is direction)
      ctx.stroke();

      ctx.restore();

      // Speech Bubble
      if (speech[sprite.id]?.text) {
        const s = speech[sprite.id];
        const bubbleX = sprite.x + STAGE_WIDTH / 2 + 20;
        const bubbleY = STAGE_HEIGHT / 2 - sprite.y - 40;

        ctx.fillStyle = 'white';
        ctx.strokeStyle = '#ccc';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bubbleX, bubbleY, 100, 30, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'black';
        ctx.font = '12px Arial';
        ctx.fillText(s.text, bubbleX + 5, bubbleY + 20);
      }
    });

  }, [sprites, selectedSpriteId, speech, backdrops, selectedBackdropId]);

  // -- Handlers --
  const addSprite = () => {
    const newId = Math.max(...sprites.map(s => s.id), 0) + 1;
    setSprites([...sprites, {
      id: newId,
      name: `Sprite${newId}`,
      x: 0,
      y: 0,
      rotation: 90,
      size: 100,
      visible: true,
      currentCostume: 1,
      costumes: [{ id: 1, name: 'costume1', color: '#' + Math.floor(Math.random() * 16777215).toString(16) }],
      sounds: [{ id: 1, name: 'Meow', duration: 0.8 }],
      blocks: [],
    }]);
    setSelectedSpriteId(newId);
  };

  const handleDragStart = (e, block) => {
    setDraggedBlock(block);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (!draggedBlock) return;

    // Add block to current sprite's script
    const newBlock = { ...draggedBlock, uniqueId: Date.now() };
    const updatedSprites = sprites.map(s => {
      if (s.id === selectedSpriteId) {
        return { ...s, blocks: [...s.blocks, newBlock] };
      }
      return s;
    });
    setSprites(updatedSprites);
    setDraggedBlock(null);
  };

  // -- Execution Engine --

  const evaluate = (input, sprite) => {
    if (typeof input === 'object' && input !== null && input.action) {
      // It's a reporter block
      switch (input.action) {
        case 'add': return evaluate(input.value.a, sprite) + evaluate(input.value.b, sprite);
        case 'subtract': return evaluate(input.value.a, sprite) - evaluate(input.value.b, sprite);
        case 'multiply': return evaluate(input.value.a, sprite) * evaluate(input.value.b, sprite);
        case 'divide': return evaluate(input.value.a, sprite) / evaluate(input.value.b, sprite);
        case 'random': return Math.floor(Math.random() * (evaluate(input.value.max, sprite) - evaluate(input.value.min, sprite) + 1)) + evaluate(input.value.min, sprite);
        case 'greaterThan': return evaluate(input.value.a, sprite) > evaluate(input.value.b, sprite);
        case 'lessThan': return evaluate(input.value.a, sprite) < evaluate(input.value.b, sprite);
        case 'equals': return evaluate(input.value.a, sprite) == evaluate(input.value.b, sprite);
        case 'and': return evaluate(input.value.a, sprite) && evaluate(input.value.b, sprite);
        case 'or': return evaluate(input.value.a, sprite) || evaluate(input.value.b, sprite);
        case 'not': return !evaluate(input.value.a, sprite);
        case 'join': return String(evaluate(input.value.a, sprite)) + String(evaluate(input.value.b, sprite));
        case 'letterOf': return String(evaluate(input.value.s, sprite))[evaluate(input.value.i, sprite) - 1] || '';
        case 'lengthOf': return String(evaluate(input.value, sprite)).length;
        case 'contains': return String(evaluate(input.value.s, sprite)).includes(evaluate(input.value.sub, sprite));
        case 'mod': return evaluate(input.value.a, sprite) % evaluate(input.value.b, sprite);
        case 'round': return Math.round(evaluate(input.value, sprite));
        case 'mathOp':
          const n = evaluate(input.value.n, sprite);
          switch (input.value.op) {
            case 'abs': return Math.abs(n);
            case 'floor': return Math.floor(n);
            case 'ceiling': return Math.ceil(n);
            case 'sqrt': return Math.sqrt(n);
            case 'sin': return Math.sin(n * Math.PI / 180);
            case 'cos': return Math.cos(n * Math.PI / 180);
            case 'tan': return Math.tan(n * Math.PI / 180);
            default: return 0;
          }
        case 'touchingMouse':
          const dx = mousePos.x - sprite.x;
          const dy = mousePos.y - sprite.y;
          return Math.sqrt(dx * dx + dy * dy) < (sprite.size / 2 + 10);
        case 'distanceTo':
          const distDx = mousePos.x - sprite.x;
          const distDy = mousePos.y - sprite.y;
          return Math.sqrt(distDx * distDx + distDy * distDy);
        case 'getTimer': return (Date.now() - (window.timerStart || Date.now())) / 1000;
        case 'getLoudness': return Math.random() * 100;
        case 'getAnswer': return answer;
        case 'mouseX': return mousePos.x;
        case 'mouseY': return mousePos.y;
        case 'currentDate':
          const date = new Date();
          switch (input.value) {
            case 'year': return date.getFullYear();
            case 'month': return date.getMonth() + 1;
            case 'date': return date.getDate();
            case 'day': return date.getDay() + 1;
            case 'hour': return date.getHours();
            case 'minute': return date.getMinutes();
            case 'second': return date.getSeconds();
            default: return 0;
          }
        case 'daysSince2000': return (Date.now() - new Date(2000, 0, 1).getTime()) / (1000 * 60 * 60 * 24);
        case 'getUsername': return 'User';
        default: return 0;
      }
    }
    return input;
  };

  const execute = async (block, sprite) => {
    switch (block.action) {
      case 'move':
        const rad = (90 - sprite.rotation) * Math.PI / 180;
        sprite.x += Math.cos(rad) * evaluate(block.value, sprite);
        sprite.y += Math.sin(rad) * evaluate(block.value, sprite);
        break;
      case 'turn':
        sprite.rotation += evaluate(block.value, sprite);
        break;
      case 'point':
        sprite.rotation = evaluate(block.value, sprite);
        break;
      case 'pointToMouse':
        const dx = mousePos.x - sprite.x;
        const dy = mousePos.y - sprite.y;
        let angle = Math.atan2(dy, dx) * 180 / Math.PI;
        sprite.rotation = 90 - angle;
        break;
      case 'goto':
        const target = evaluate(block.value, sprite);
        sprite.x = target.x;
        sprite.y = target.y;
        break;
      case 'gotoRandom':
        sprite.x = (Math.random() * STAGE_WIDTH) - (STAGE_WIDTH / 2);
        sprite.y = (Math.random() * STAGE_HEIGHT) - (STAGE_HEIGHT / 2);
        break;
      case 'changeX': sprite.x += evaluate(block.value, sprite); break;
      case 'setX': sprite.x = evaluate(block.value, sprite); break;
      case 'changeY': sprite.y += evaluate(block.value, sprite); break;
      case 'setY': sprite.y = evaluate(block.value, sprite); break;
      case 'say':
      case 'think':
        setSpeech(prev => ({ ...prev, [sprite.id]: { text: evaluate(block.value, sprite), type: block.action } }));
        if (block.duration) {
          await new Promise(r => setTimeout(r, block.duration));
          setSpeech(prev => ({ ...prev, [sprite.id]: null }));
        }
        break;
      case 'show': sprite.visible = true; break;
      case 'hide': sprite.visible = false; break;
      case 'changeSize': sprite.size += evaluate(block.value, sprite); break;
      case 'setSize': sprite.size = evaluate(block.value, sprite); break;
      case 'wait': await new Promise(r => setTimeout(r, evaluate(block.value, sprite))); break;
      case 'switchBackdrop':
        const newBackdropName = evaluate(block.value, sprite);
        const newBackdrop = backdrops.find(b => b.name === newBackdropName) || backdrops[0];
        setSelectedBackdropId(newBackdrop.id);
        triggerEvent('backdrop', newBackdrop.name);
        break;
      case 'stopAll': setIsRunning(false); return 'stop';
      // Add more actions here
    }
    return 'continue';
  };

  // Parse flat list into scripts (stacks starting with Hat blocks)
  const parseScripts = (blocks) => {
    const scripts = [];
    let currentScript = [];

    blocks.forEach(block => {
      if (block.shape === 'hat') {
        if (currentScript.length > 0) scripts.push(currentScript);
        currentScript = [block];
      } else {
        if (currentScript.length > 0) currentScript.push(block);
      }
    });
    if (currentScript.length > 0) scripts.push(currentScript);
    return scripts;
  };

  const triggerEvent = async (eventName, payload) => {
    setIsRunning(true);
    window.timerStart = Date.now();

    // Find all scripts in all sprites that match the event
    const promises = sprites.map(async (sprite) => {
      const scripts = parseScripts(sprite.blocks);

      const matchingScripts = scripts.filter(script => {
        const hat = script[0];
        if (!hat) return false;
        if (eventName === 'flag' && hat.action === 'whenFlag') return true;
        if (eventName === 'key' && hat.action === 'whenKey' && hat.value === payload) return true;
        if (eventName === 'clicked' && hat.action === 'whenClicked' && sprite.id === payload) return true;
        if (eventName === 'backdrop' && hat.action === 'whenBackdrop' && hat.value === payload) return true;
        return false;
      });

      // Execute matching scripts concurrently
      await Promise.all(matchingScripts.map(async (script) => {
        let currentSprite = { ...sprite }; // Local copy for this script execution

        // Helper to update global sprite state
        const syncSprite = () => {
          setSprites(prev => prev.map(s => s.id === currentSprite.id ? currentSprite : s));
        };

        for (let i = 1; i < script.length; i++) { // Skip hat block
          if (!isRunning) break;
          const block = script[i];
          const result = await execute(block, currentSprite);
          syncSprite();
          if (result === 'stop') break;
          await new Promise(r => setTimeout(r, 10));
        }
      }));
    });

    await Promise.all(promises);
    setIsRunning(false);
  };

  const runBlocks = () => triggerEvent('flag');

  const handleExtensionSelect = (ext) => {
    if (!categories.find(c => c.id === ext.id)) {
      setCategories(prev => [...prev, { id: ext.id, icon: ext.name[0], color: ext.color, label: ext.name }]);
      // Initialize empty blocks for this extension if not exists
      setBlockDefinitions(prev => {
        if (!prev[ext.id]) {
          return {
            ...prev,
            [ext.id]: [
              { id: `${ext.id}-sample`, label: `${ext.name} block`, action: 'say', value: `Hello from ${ext.name}` }
            ]
          };
        }
        return prev;
      });
    }
    setSelectedCategory(ext.id);
    setIsExtensionsOpen(false);
  };

  const handleBoardSelect = (board) => {
    setSelectedBoard(board);
    setIsBoardModalOpen(false);
  };

  const handleConnect = (port) => {
    setIsConnected(true);
    setIsConnectModalOpen(false);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
  };

  const handleSave = () => {
    const projectData = {
      sprites,
      backdrops,
      variables,
      blockDefinitions
    };
    const blob = new Blob([JSON.stringify(projectData)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'project.sb3'; // Using sb3 extension for familiarity, though format is custom JSON
    a.click();
  };

  // -- Render --
  return (
    <div className="flex flex-col h-screen bg-white text-xs select-none overflow-hidden font-sans">
      <ExtensionsModal isOpen={isExtensionsOpen} onClose={() => setIsExtensionsOpen(false)} onSelect={handleExtensionSelect} />
      <BoardModal isOpen={isBoardModalOpen} onClose={() => setIsBoardModalOpen(false)} onSelect={handleBoardSelect} selectedBoard={selectedBoard} />
      <ConnectModal isOpen={isConnectModalOpen} onClose={() => setIsConnectModalOpen(false)} isConnected={isConnected} onConnect={handleConnect} onDisconnect={handleDisconnect} />

      {/* 1. Menu Bar */}
      <div className="h-10 bg-[#4C1F7A] flex items-center px-2 justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 font-bold text-white text-sm">
            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-[#4C1F7A]">P</div>
            Pictoblox
          </div>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1 text-white hover:bg-white/10 rounded transition-colors flex items-center gap-1">
              <Globe size={14} />
            </button>
            <button onClick={handleSave} className="px-3 py-1 text-white hover:bg-white/10 rounded transition-colors">File</button>
            <button className="px-3 py-1 text-white hover:bg-white/10 rounded transition-colors">Edit</button>
            <button className="px-3 py-1 text-white hover:bg-white/10 rounded transition-colors">Tutorials</button>
            <button onClick={() => setIsBoardModalOpen(true)} className="px-3 py-1 text-white hover:bg-white/10 rounded transition-colors flex items-center gap-2">
              Board
              {selectedBoard && <span className="bg-white/20 px-1 rounded text-[10px]">{selectedBoard.name}</span>}
            </button>
            <button onClick={() => setIsConnectModalOpen(true)} className="px-3 py-1 text-white hover:bg-white/10 rounded transition-colors flex items-center gap-2">
              Connect
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-white/10 rounded px-3 py-1 text-white flex items-center gap-2">
            <input className="bg-transparent border-none outline-none text-white placeholder-white/70 w-32" placeholder="Untitled-1" />
          </div>
          <button className="px-3 py-1 bg-[#FF8C00] text-white rounded font-bold hover:bg-[#FF8C00]/90">
            Sign in
          </button>
        </div>
      </div>

      {/* 2. Main Workspace */}
      <div className="flex-1 flex overflow-hidden">

        {/* Left Pane: Block Palette */}
        <div className="w-[320px] flex flex-col border-r border-gray-200 bg-[#F9F9F9]">

          {/* Tabs */}
          <div className="flex items-center h-10 border-b border-gray-200 bg-white">
            <button
              onClick={() => setActiveTab('code')}
              className={`flex-1 h-full flex items-center justify-center gap-2 text-xs font-bold border-b-2 ${activeTab === 'code' ? 'border-[#4C1F7A] text-[#4C1F7A]' : 'border-transparent text-gray-500 hover:text-[#4C1F7A]'}`}
            >
              <div className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[8px]">&lt;/&gt;</div>
              Code
            </button>
            <button
              onClick={() => setActiveTab('costumes')}
              className={`flex-1 h-full flex items-center justify-center gap-2 text-xs font-bold border-b-2 ${activeTab === 'costumes' ? 'border-[#4C1F7A] text-[#4C1F7A]' : 'border-transparent text-gray-500 hover:text-[#4C1F7A]'}`}
            >
              <div className="w-4 h-4 rounded-full border border-current flex items-center justify-center">🎨</div>
              Costumes
            </button>
            <button
              onClick={() => setActiveTab('sounds')}
              className={`flex-1 h-full flex items-center justify-center gap-2 text-xs font-bold border-b-2 ${activeTab === 'sounds' ? 'border-[#4C1F7A] text-[#4C1F7A]' : 'border-transparent text-gray-500 hover:text-[#4C1F7A]'}`}
            >
              <div className="w-4 h-4 rounded-full border border-current flex items-center justify-center">🔊</div>
              Sounds
            </button>
          </div>

          {/* Palette Content */}
          <div className="flex-1 flex overflow-hidden">
            {activeTab === 'code' && (
              <>
                {/* Category Selector */}
                <div className="w-14 flex flex-col overflow-y-auto border-r border-gray-200 bg-white py-2 scrollbar-hide">
                  {categories.map(cat => (
                    <div key={cat.id} className="flex flex-col items-center mb-1 cursor-pointer group" onClick={() => setSelectedCategory(cat.id)}>
                      <div
                        className="w-6 h-6 rounded-full mb-1 flex items-center justify-center text-white transition-transform group-hover:scale-110"
                        style={{ backgroundColor: cat.color }}
                      >
                        {/* Simple colored circle for now */}
                      </div>
                      <span className="text-[9px] text-gray-600 font-medium">{cat.label}</span>
                    </div>
                  ))}
                  {/* Extensions Button */}
                  <div className="mt-auto flex flex-col items-center pt-2 pb-2">
                    <button
                      onClick={() => setIsExtensionsOpen(true)}
                      className="w-10 h-10 bg-[#4C1F7A] rounded text-white flex items-center justify-center hover:bg-[#4C1F7A]/90"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>

                {/* Block List */}
                <div className="flex-1 overflow-y-auto p-2 bg-[#F9F9F9]">
                  <h3 className="font-bold text-sm mb-3" style={{ color: categories.find(c => c.id === selectedCategory)?.color }}>
                    {categories.find(c => c.id === selectedCategory)?.label}
                  </h3>
                  <div className="space-y-2">
                    {currentBlocks.map(block => (
                      <div
                        key={block.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, block)}
                        className="cursor-grab"
                      >
                        <BlockRenderer
                          block={block}
                          color={categories.find(c => c.id === selectedCategory)?.color}
                        >
                          {block.label}
                        </BlockRenderer>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'costumes' && selectedSprite && (
              <div className="flex-1 flex overflow-hidden">
                {/* Costume List */}
                <div className="w-24 border-r border-gray-200 bg-gray-50 flex flex-col overflow-y-auto p-2 gap-2">
                  {selectedSprite.costumes?.map((c, idx) => (
                    <div
                      key={c.id}
                      className={`aspect-square border rounded flex flex-col items-center justify-center cursor-pointer ${selectedSprite.currentCostume === c.id ? 'border-[#4C1F7A] bg-[#E6F0FF]' : 'border-gray-200 bg-white'}`}
                      onClick={() => {
                        const newSprites = sprites.map(s => s.id === selectedSprite.id ? { ...s, currentCostume: c.id } : s);
                        setSprites(newSprites);
                      }}
                    >
                      <div className="w-10 h-10 rounded-full" style={{ backgroundColor: c.color }}></div>
                      <span className="text-[10px] mt-1">{idx + 1}</span>
                      <span className="text-[9px] text-gray-500 truncate w-full text-center">{c.name}</span>
                    </div>
                  ))}
                  <button
                    className="w-full aspect-square border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center text-gray-400 hover:border-[#4C1F7A] hover:text-[#4C1F7A]"
                    onClick={() => {
                      const newId = Math.max(...(selectedSprite.costumes?.map(c => c.id) || [0]), 0) + 1;
                      const newCostume = { id: newId, name: `costume${newId}`, color: '#' + Math.floor(Math.random() * 16777215).toString(16) };
                      const newSprites = sprites.map(s => s.id === selectedSprite.id ? { ...s, costumes: [...(s.costumes || []), newCostume] } : s);
                      setSprites(newSprites);
                    }}
                  >
                    <Plus size={20} />
                    <span className="text-[9px]">Add</span>
                  </button>
                </div>
                {/* Editor */}
                <div className="flex-1 bg-gray-100 flex items-center justify-center relative">
                  <div className="text-gray-400 flex flex-col items-center">
                    <div className="w-64 h-64 bg-white shadow rounded flex items-center justify-center mb-4">
                      <div
                        className="w-32 h-32 rounded-full"
                        style={{ backgroundColor: selectedSprite.costumes?.find(c => c.id === selectedSprite.currentCostume)?.color }}
                      ></div>
                    </div>
                    <span>Costume Editor Placeholder</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'sounds' && selectedSprite && (
              <div className="flex-1 flex overflow-hidden">
                {/* Sound List */}
                <div className="w-24 border-r border-gray-200 bg-gray-50 flex flex-col overflow-y-auto p-2 gap-2">
                  {selectedSprite.sounds?.map((s, idx) => (
                    <div
                      key={s.id}
                      className="aspect-square border border-gray-200 bg-white rounded flex flex-col items-center justify-center cursor-pointer hover:border-[#4C1F7A]"
                    >
                      <div className="text-2xl">🔊</div>
                      <span className="text-[9px] text-gray-500 truncate w-full text-center mt-1">{s.name}</span>
                      <span className="text-[8px] text-gray-400">{s.duration}s</span>
                    </div>
                  ))}
                  <button
                    className="w-full aspect-square border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center text-gray-400 hover:border-[#4C1F7A] hover:text-[#4C1F7A]"
                    onClick={() => {
                      const newId = Math.max(...(selectedSprite.sounds?.map(s => s.id) || [0]), 0) + 1;
                      const newSound = { id: newId, name: `Sound${newId}`, duration: (Math.random() * 2).toFixed(1) };
                      const newSprites = sprites.map(s => s.id === selectedSprite.id ? { ...s, sounds: [...(s.sounds || []), newSound] } : s);
                      setSprites(newSprites);
                    }}
                  >
                    <Plus size={20} />
                    <span className="text-[9px]">Add</span>
                  </button>
                </div>
                {/* Editor */}
                <div className="flex-1 bg-gray-100 flex items-center justify-center">
                  <div className="text-gray-400 flex flex-col items-center">
                    <div className="text-6xl mb-4">〰️</div>
                    <span>Sound Editor Placeholder</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center Pane: Workspace */}
        <div
          className="flex-1 bg-[#F0F0F0] relative overflow-hidden flex flex-col"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          {/* Workspace Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
            <button className="p-2 bg-white rounded-full shadow hover:bg-gray-50"><ZoomIn size={16} /></button>
            <button className="p-2 bg-white rounded-full shadow hover:bg-gray-50"><ZoomOut size={16} /></button>
            <button className="p-2 bg-white rounded-full shadow hover:bg-gray-50"><RotateCcw size={16} /></button>
          </div>

          {/* Script Area */}
          <div className="flex-1 p-8 overflow-auto">
            {selectedSprite ? (
              <div className="min-h-full min-w-full">
                {selectedSprite.blocks.length === 0 && (
                  <div className="text-gray-400 text-center mt-20 font-medium">
                    Drag blocks here to start coding
                  </div>
                )}
                <div className="space-y-0">
                  {selectedSprite.blocks.map((block, idx) => (
                    <div
                      key={block.uniqueId || idx}
                      className="cursor-pointer w-max mb-[-4px] relative z-10"
                    >
                      <BlockRenderer
                        block={block}
                        color={categories.find(c => blockDefinitions[c.id]?.find(b => b.id === block.id))?.color || '#999'}
                      >
                        {block.label}
                      </BlockRenderer>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                No sprite selected
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Stage & Sprites */}
        <div className="w-[480px] flex flex-col border-l border-gray-200 bg-white">

          {/* Stage Header */}
          <div className="h-10 bg-white border-b border-gray-200 flex items-center justify-between px-3">
            <div className="flex items-center gap-2">
              <button
                onClick={runBlocks}
                className="w-8 h-8 rounded hover:bg-green-100 flex items-center justify-center transition-colors"
              >
                <Play size={20} className="text-green-500 fill-green-500" />
              </button>
              <button
                onClick={() => setIsRunning(false)}
                className="w-8 h-8 rounded hover:bg-red-100 flex items-center justify-center transition-colors"
              >
                <Square size={18} className="text-red-500 fill-red-500" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-1 hover:bg-gray-100 rounded"><Maximize2 size={16} className="text-gray-600" /></button>
            </div>
          </div>

          {/* Stage Canvas */}
          <div className="relative bg-white flex items-center justify-center p-2">
            <canvas
              ref={canvasRef}
              width={STAGE_WIDTH}
              height={STAGE_HEIGHT}
              className="border border-gray-200 rounded-lg"
              style={{ width: '100%', height: 'auto', maxWidth: '480px' }}
            />
          </div>

          {/* Sprite Pane */}
          <div className="flex-1 flex flex-col border-t border-gray-200 bg-white">

            {/* Sprite Info Bar */}
            <div className="h-12 flex items-center px-4 gap-4 text-xs text-gray-600 border-b border-gray-100">
              <div className="flex flex-col">
                <span className="font-bold">Sprite</span>
                <input
                  className="border rounded px-1 py-0.5 w-20"
                  value={selectedSprite?.name || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSprites(sprites.map(s => s.id === selectedSpriteId ? { ...s, name: val } : s));
                  }}
                />
              </div>
              <div className="flex gap-2">
                <div className="flex flex-col items-center">
                  <span>x</span>
                  <input
                    className="border rounded px-1 py-0.5 w-12 text-center"
                    value={Math.round(selectedSprite?.x || 0)}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSprites(sprites.map(s => s.id === selectedSpriteId ? { ...s, x: val } : s));
                    }}
                  />
                </div>
                <div className="flex flex-col items-center">
                  <span>y</span>
                  <input
                    className="border rounded px-1 py-0.5 w-12 text-center"
                    value={Math.round(selectedSprite?.y || 0)}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSprites(sprites.map(s => s.id === selectedSpriteId ? { ...s, y: val } : s));
                    }}
                  />
                </div>
              </div>
              <div className="flex flex-col items-center">
                <span>Size</span>
                <input
                  className="border rounded px-1 py-0.5 w-12 text-center"
                  value={selectedSprite?.size || 100}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setSprites(sprites.map(s => s.id === selectedSpriteId ? { ...s, size: val } : s));
                  }}
                />
              </div>
              <div className="flex flex-col items-center">
                <span>Direction</span>
                <input
                  className="border rounded px-1 py-0.5 w-12 text-center"
                  value={selectedSprite?.rotation || 90}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setSprites(sprites.map(s => s.id === selectedSpriteId ? { ...s, rotation: val } : s));
                  }}
                />
              </div>
            </div>

            {/* Sprites & Backdrops List */}
            <div className="flex-1 flex overflow-hidden">

              {/* Sprites List */}
              <div className="flex-1 p-2 overflow-y-auto relative">
                <div className="grid grid-cols-3 gap-2">
                  {sprites.map(sprite => (
                    <div
                      key={sprite.id}
                      onClick={() => setSelectedSpriteId(sprite.id)}
                      className={`aspect-square rounded-lg border-2 flex flex-col items-center justify-center cursor-pointer relative group ${sprite.id === selectedSpriteId ? 'border-[#4C97FF] bg-[#E6F0FF]' : 'border-transparent hover:border-gray-200'}`}
                    >
                      <div className="text-2xl mb-1">🤖</div>
                      <span className="text-[10px] truncate w-full text-center px-1">{sprite.name}</span>
                      {sprite.id === selectedSpriteId && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (sprites.length > 1) {
                              setSprites(sprites.filter(s => s.id !== sprite.id));
                              if (selectedSpriteId === sprite.id) setSelectedSpriteId(sprites[0].id);
                            }
                          }}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 size={10} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Add Sprite Button */}
                <button
                  onClick={addSprite}
                  className="absolute bottom-4 right-4 w-10 h-10 bg-[#4C97FF] hover:bg-[#4C97FF]/90 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110"
                >
                  <div className="text-xl">🐱</div>
                  <div className="absolute -top-1 -right-1 bg-white rounded-full p-0.5">
                    <Plus size={10} className="text-[#4C97FF]" />
                  </div>
                </button>
              </div>

              {/* Stage/Backdrops Selector */}
              <div className="w-24 border-l border-gray-200 p-2 flex flex-col items-center">
                <span className="text-[10px] font-bold text-gray-500 mb-2">Stage</span>
                <div className="w-full aspect-[4/3] border border-gray-200 rounded bg-white mb-2 overflow-hidden relative">
                  <div style={{ backgroundColor: backdrops.find(b => b.id === selectedBackdropId)?.color || '#fff' }} className="w-full h-full"></div>
                </div>
                <span className="text-[10px] text-gray-500">Backdrops</span>
                <span className="text-xs font-bold">{backdrops.length}</span>

                {/* Backdrops List (Mini) */}
                <div className="w-full mt-2 flex flex-col gap-1 overflow-y-auto max-h-20">
                  {backdrops.map(bd => (
                    <div
                      key={bd.id}
                      onClick={() => setSelectedBackdropId(bd.id)}
                      className={`w-full aspect-[4/3] border rounded cursor-pointer ${bd.id === selectedBackdropId ? 'border-[#4C97FF]' : 'border-gray-200'}`}
                      style={{ backgroundColor: bd.color }}
                    ></div>
                  ))}
                </div>

                {/* Add Backdrop Button */}
                <button
                  onClick={() => {
                    const newId = Math.max(...backdrops.map(b => b.id), 0) + 1;
                    setBackdrops([...backdrops, { id: newId, name: `backdrop${newId}`, color: '#' + Math.floor(Math.random() * 16777215).toString(16) }]);
                    setSelectedBackdropId(newId);
                  }}
                  className="mt-auto w-8 h-8 bg-[#4C97FF] hover:bg-[#4C97FF]/90 text-white rounded-full shadow flex items-center justify-center"
                >
                  <Plus size={16} />
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Blocks;
