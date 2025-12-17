import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { 
  ArrowLeft, Play, Square, Save, FolderOpen, Download, Upload, 
  Trash2, Settings, Moon, Sun, Terminal, FileCode, Copy, 
  RotateCcw, Maximize2, Minimize2, AlertCircle, CheckCircle2,
  Wifi, WifiOff, Cpu
} from 'lucide-react';
import { getTheme, getLightTheme, getDarkTheme, getHeaderStyle, getButtonStyle, getGradientStyle } from '../theme';

const PyEditor = () => {
  const navigate = useNavigate();
  const editorRef = useRef(null);
  
  // Editor state
  const [code, setCode] = useState(`# Welcome to LeapBlocks Python Editor!
# Write your Python code here

def hello():
    print("Hello from LeapBlocks! 🐍")
    print("Let's code something amazing!")

# Call the function
hello()

# Try some math
for i in range(1, 6):
    print(f"Square of {i} is {i**2}")

# Lists and loops
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(f"I love {fruit}!")
`);
  
  const [output, setOutput] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isOutputMaximized, setIsOutputMaximized] = useState(false);
  const [files, setFiles] = useState([
    { id: 1, name: 'main.py', content: code, active: true }
  ]);
  const [activeFileId, setActiveFileId] = useState(1);
  const [isHardwareConnected, setIsHardwareConnected] = useState(false);
  const [executionTime, setExecutionTime] = useState(0);

  const activeFile = files.find(f => f.id === activeFileId);

  // Handle editor mount
  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
    
    // Configure Python language features
    monaco.languages.registerCompletionItemProvider('python', {
      provideCompletionItems: (model, position) => {
        const suggestions = [
          {
            label: 'print',
            kind: monaco.languages.CompletionItemKind.Function,
            insertText: 'print(${1:message})',
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            documentation: 'Print output to console'
          },
          {
            label: 'for',
            kind: monaco.languages.CompletionItemKind.Keyword,
            insertText: 'for ${1:i} in range(${2:10}):\n    ${3:pass}',
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            documentation: 'For loop'
          },
          {
            label: 'if',
            kind: monaco.languages.CompletionItemKind.Keyword,
            insertText: 'if ${1:condition}:\n    ${2:pass}',
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            documentation: 'If statement'
          },
          {
            label: 'def',
            kind: monaco.languages.CompletionItemKind.Keyword,
            insertText: 'def ${1:function_name}(${2:params}):\n    ${3:pass}',
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            documentation: 'Define function'
          },
        ];
        return { suggestions };
      }
    });
  };

  // Simple Python interpreter (sandbox)
  const runPythonCode = async () => {
    setIsRunning(true);
    setOutput([]);
    const startTime = Date.now();
    
    try {
      // Create a sandboxed execution environment
      const logs = [];
      
      // Custom print function
      const customPrint = (...args) => {
        logs.push({
          type: 'output',
          content: args.map(arg => String(arg)).join(' '),
          timestamp: new Date().toLocaleTimeString()
        });
      };

      // Simulate Python execution with JavaScript
      // This is a simplified version - in production you'd use Pyodide or server-side Python
      try {
        // Replace Python print with custom print
        let jsCode = code
          .replace(/print\((.*?)\)/g, 'customPrint($1)')
          .replace(/range\((\d+),\s*(\d+)\)/g, '(() => { const arr = []; for(let i=$1; i<$2; i++) arr.push(i); return arr; })()')
          .replace(/range\((\d+)\)/g, '(() => { const arr = []; for(let i=0; i<$1; i++) arr.push(i); return arr; })()');

        // Execute the code
        const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
        const func = new AsyncFunction('customPrint', jsCode);
        await func(customPrint);

        setOutput(logs);
        
        if (logs.length === 0) {
          setOutput([{
            type: 'info',
            content: '✓ Code executed successfully with no output',
            timestamp: new Date().toLocaleTimeString()
          }]);
        }
      } catch (error) {
        setOutput([{
          type: 'error',
          content: `Error: ${error.message}`,
          timestamp: new Date().toLocaleTimeString()
        }]);
      }
    } catch (error) {
      setOutput([{
        type: 'error',
        content: `Execution failed: ${error.message}`,
        timestamp: new Date().toLocaleTimeString()
      }]);
    }
    
    const endTime = Date.now();
    setExecutionTime(endTime - startTime);
    setIsRunning(false);
  };

  // Stop execution
  const stopExecution = () => {
    setIsRunning(false);
    setOutput([...output, {
      type: 'warning',
      content: 'Execution stopped by user',
      timestamp: new Date().toLocaleTimeString()
    }]);
  };

  // Clear output
  const clearOutput = () => {
    setOutput([]);
    setExecutionTime(0);
  };

  // Save file
  const saveFile = () => {
    const updatedFiles = files.map(f => 
      f.id === activeFileId ? { ...f, content: code } : f
    );
    setFiles(updatedFiles);
    
    // Download file
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeFile.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  // New file
  const newFile = () => {
    const newId = Math.max(...files.map(f => f.id)) + 1;
    const newFile = {
      id: newId,
      name: `script${newId}.py`,
      content: '# New Python file\n\nprint("Hello, World!")\n',
      active: false
    };
    setFiles([...files, newFile]);
    switchFile(newId);
  };

  // Delete file
  const deleteFile = (id) => {
    if (files.length === 1) return;
    const updatedFiles = files.filter(f => f.id !== id);
    setFiles(updatedFiles);
    if (activeFileId === id) {
      switchFile(updatedFiles[0].id);
    }
  };

  // Switch file
  const switchFile = (id) => {
    // Save current file content
    const updatedFiles = files.map(f => 
      f.id === activeFileId ? { ...f, content: code } : f
    );
    setFiles(updatedFiles);
    
    // Load new file
    setActiveFileId(id);
    const file = updatedFiles.find(f => f.id === id);
    setCode(file.content);
  };

  // Example code snippets
  const loadExample = (exampleType) => {
    const examples = {
      basic: `# Basic Python Examples

# Variables
name = "Alice"
age = 25
print(f"Hello, {name}! You are {age} years old.")

# Math operations
result = 10 + 5 * 2
print(f"10 + 5 * 2 = {result}")

# Loops
for i in range(1, 6):
    print(f"Count: {i}")
`,
      functions: `# Python Functions

def greet(name):
    return f"Hello, {name}!"

def add_numbers(a, b):
    return a + b

def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

# Test functions
print(greet("Python"))
print(f"5 + 3 = {add_numbers(5, 3)}")
print(f"Factorial of 5 = {factorial(5)}")
`,
      lists: `# Working with Lists

# Create a list
numbers = [1, 2, 3, 4, 5]
print("Original list:", numbers)

# List operations
numbers.append(6)
print("After append:", numbers)

# List comprehension
squares = [x**2 for x in numbers]
print("Squares:", squares)

# Filtering
evens = [x for x in numbers if x % 2 == 0]
print("Even numbers:", evens)

# Sum and average
total = sum(numbers)
average = total / len(numbers)
print(f"Sum: {total}, Average: {average}")
`,
      hardware: `# MicroPython for ESP32/Arduino
# (Simulated - requires hardware connection)

from machine import Pin, PWM
import time

# LED Control
led = Pin(2, Pin.OUT)

def blink(times):
    for i in range(times):
        led.value(1)  # Turn on
        print(f"LED ON - Blink {i+1}")
        time.sleep(0.5)
        led.value(0)  # Turn off
        print(f"LED OFF - Blink {i+1}")
        time.sleep(0.5)

# Servo Control
servo = PWM(Pin(15), freq=50)

def set_angle(angle):
    duty = int((angle / 180) * 102 + 26)
    servo.duty(duty)
    print(f"Servo angle set to {angle}°")

# Run examples
print("Starting LED blink...")
blink(5)

print("Moving servo...")
for angle in [0, 90, 180, 90, 0]:
    set_angle(angle)
    time.sleep(1)

print("Done!")
`,
    };
    setCode(examples[exampleType] || examples.basic);
  };

  const bgColor = isDarkMode ? 'bg-gray-900' : 'bg-gray-50';
  const cardBg = isDarkMode ? 'bg-gray-800' : 'bg-white';
  const textColor = isDarkMode ? 'text-white' : 'text-gray-800';
  const borderColor = isDarkMode ? 'border-gray-700' : 'border-gray-200';

  return (
    <div className={`h-screen ${bgColor} flex flex-col`}>
      {/* Header */}
      <div style={getHeaderStyle(isDarkMode)}>
        <div className="flex items-center justify-between px-4 py-2 w-full">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              style={{
                color: getTheme(isDarkMode).textInverse,
                background: getTheme(isDarkMode).buttonHover,
                padding: '8px 12px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => e.target.style.background = getTheme(isDarkMode).buttonPrimary}
              onMouseOut={(e) => e.target.style.background = getTheme(isDarkMode).buttonHover}
            >
              <ArrowLeft size={18} />
            </button>
            
            <div className="flex items-center gap-3">
              <div style={{
                background: getTheme(isDarkMode).primary,
                padding: '8px 12px',
                borderRadius: '8px',
                fontWeight: 'bold',
                color: 'white',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <FileCode size={16} />
                LeapBlocks
              </div>
              <span style={{
                color: getTheme(isDarkMode).textInverse,
                fontWeight: '600'
              }}>Python Editor</span>
            </div>
            
            <div className="flex items-center gap-1 ml-4">
              {['File', 'Edit', 'View', 'Run', 'Tools'].map(item => (
                <button key={item} style={{
                  color: getTheme(isDarkMode).textInverse,
                  background: 'transparent',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => e.target.style.background = getTheme(isDarkMode).buttonHover}
                onMouseOut={(e) => e.target.style.background = 'transparent'}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Hardware connection indicator */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 12px',
              borderRadius: '8px',
              background: isHardwareConnected ? `${getTheme(isDarkMode).success}20` : `${getTheme(isDarkMode).textSecondary}20`,
              border: `1px solid ${isHardwareConnected ? getTheme(isDarkMode).success : getTheme(isDarkMode).textSecondary}`
            }}>
              {isHardwareConnected ? <Wifi size={16} style={{color: getTheme(isDarkMode).success}} /> : <WifiOff size={16} style={{color: getTheme(isDarkMode).textSecondary}} />}
              <span style={{
                color: getTheme(isDarkMode).textInverse,
                fontSize: '12px'
              }}>
                {isHardwareConnected ? 'Connected' : 'No Device'}
              </span>
            </div>

            <button style={{
              color: getTheme(isDarkMode).textInverse,
              background: getTheme(isDarkMode).buttonHover,
              padding: '8px 12px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseOver={(e) => e.target.style.background = getTheme(isDarkMode).buttonPrimary}
            onMouseOut={(e) => e.target.style.background = getTheme(isDarkMode).buttonHover}
            >
              <Settings size={20} />
            </button>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              style={{
                color: getTheme(isDarkMode).textInverse,
                background: getTheme(isDarkMode).buttonHover,
                padding: '8px 12px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseOver={(e) => e.target.style.background = getTheme(isDarkMode).buttonPrimary}
              onMouseOut={(e) => e.target.style.background = getTheme(isDarkMode).buttonHover}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar - File Explorer & Examples */}
        <div className={`w-64 ${cardBg} border-r ${borderColor} flex flex-col`}>
          {/* Files Section */}
          <div className={`p-3 border-b ${borderColor}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className={`text-sm font-bold ${textColor} uppercase tracking-wider`}>Files</h3>
              <button
                onClick={newFile}
                className="bg-blue-500 hover:bg-blue-600 text-white p-1.5 rounded-lg transition-all"
              >
                <FileCode size={14} />
              </button>
            </div>
            <div className="space-y-1">
              {files.map(file => (
                <div
                  key={file.id}
                  onClick={() => switchFile(file.id)}
                  className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all ${
                    file.id === activeFileId 
                      ? 'bg-blue-100 dark:bg-blue-900 border-2 border-blue-500' 
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <FileCode size={14} className={file.id === activeFileId ? 'text-blue-600' : 'text-gray-500'} />
                    <span className={`text-sm ${textColor}`}>{file.name}</span>
                  </div>
                  {files.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteFile(file.id);
                      }}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className={`p-3 border-b ${borderColor}`}>
            <h3 className={`text-xs font-bold ${textColor} uppercase tracking-wider mb-2`}>Quick Actions</h3>
            <div className="space-y-1">
              <button
                onClick={saveFile}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all text-sm"
              >
                <Save size={14} />
                Save & Download
              </button>
              <button
                onClick={() => document.getElementById('file-upload').click()}
                className="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all text-sm"
              >
                <Upload size={14} />
                Upload File
              </button>
              <input
                id="file-upload"
                type="file"
                accept=".py,.txt"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      setCode(event.target.result);
                    };
                    reader.readAsText(file);
                  }
                }}
              />
            </div>
          </div>

          {/* Example Code */}
          <div className={`flex-1 overflow-y-auto p-3`}>
            <h3 className={`text-xs font-bold ${textColor} uppercase tracking-wider mb-2`}>Example Code</h3>
            <div className="space-y-2">
              {[
                { id: 'basic', label: '📚 Basic Examples', desc: 'Variables, loops, math' },
                { id: 'functions', label: '⚡ Functions', desc: 'Define and use functions' },
                { id: 'lists', label: '📋 Lists & Arrays', desc: 'List operations' },
                { id: 'hardware', label: '🤖 Hardware Control', desc: 'ESP32/Arduino code' },
              ].map(example => (
                <button
                  key={example.id}
                  onClick={() => loadExample(example.id)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
                >
                  <div className={`font-semibold text-sm ${textColor} mb-1`}>{example.label}</div>
                  <div className="text-xs text-gray-500">{example.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center - Code Editor */}
        <div className="flex-1 flex flex-col">
          {/* Editor Toolbar */}
          <div className={`${cardBg} border-b ${borderColor} px-4 py-2 flex items-center justify-between`}>
            <div className="flex items-center gap-2">
              <span className={`text-sm font-semibold ${textColor}`}>{activeFile?.name}</span>
              <span className="text-xs text-gray-500">Python 3.x</span>
            </div>
            <div className="flex items-center gap-2">
              {!isRunning ? (
                <button
                  onClick={runPythonCode}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-lg"
                >
                  <Play size={16} fill="white" />
                  Run Code
                </button>
              ) : (
                <button
                  onClick={stopExecution}
                  className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-lg animate-pulse"
                >
                  <Square size={16} fill="white" />
                  Stop
                </button>
              )}
              <button
                onClick={clearOutput}
                className={`${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'} ${textColor} px-3 py-2 rounded-lg transition-all`}
              >
                <RotateCcw size={16} />
              </button>
            </div>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 overflow-hidden">
            <Editor
              height="100%"
              defaultLanguage="python"
              value={code}
              onChange={(value) => setCode(value || '')}
              onMount={handleEditorDidMount}
              theme={isDarkMode ? 'vs-dark' : 'light'}
              options={{
                fontSize: 14,
                minimap: { enabled: true },
                scrollBeyondLastLine: false,
                wordWrap: 'on',
                automaticLayout: true,
                suggestOnTriggerCharacters: true,
                quickSuggestions: true,
                lineNumbers: 'on',
                folding: true,
                bracketPairColorization: { enabled: true },
              }}
            />
          </div>
        </div>

        {/* Right Panel - Output Console */}
        <div className={`${isOutputMaximized ? 'w-1/2' : 'w-96'} ${cardBg} border-l ${borderColor} flex flex-col transition-all duration-300`}>
          {/* Console Header */}
          <div className={`border-b ${borderColor} px-4 py-2 flex items-center justify-between`}>
            <div className="flex items-center gap-2">
              <Terminal size={16} className="text-green-500" />
              <h3 className={`text-sm font-bold ${textColor}`}>Output Console</h3>
              {executionTime > 0 && (
                <span className="text-xs text-gray-500">({executionTime}ms)</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={clearOutput}
                className="text-gray-500 hover:text-gray-700 p-1"
                title="Clear output"
              >
                <Trash2 size={14} />
              </button>
              <button
                onClick={() => setIsOutputMaximized(!isOutputMaximized)}
                className="text-gray-500 hover:text-gray-700 p-1"
              >
                {isOutputMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </button>
            </div>
          </div>

          {/* Console Output */}
          <div className={`flex-1 overflow-y-auto p-4 font-mono text-sm ${isDarkMode ? 'bg-gray-950' : 'bg-gray-100'}`}>
            {output.length === 0 ? (
              <div className="text-center text-gray-500 py-10">
                <Terminal size={48} className="mx-auto mb-3 opacity-50" />
                <p>Click "Run Code" to see output here</p>
              </div>
            ) : (
              <div className="space-y-2">
                {output.map((log, index) => (
                  <div
                    key={index}
                    className={`p-2 rounded flex items-start gap-2 ${
                      log.type === 'error' 
                        ? 'bg-red-500/10 text-red-500 border-l-4 border-red-500' 
                        : log.type === 'warning'
                        ? 'bg-yellow-500/10 text-yellow-500 border-l-4 border-yellow-500'
                        : log.type === 'info'
                        ? 'bg-blue-500/10 text-blue-500 border-l-4 border-blue-500'
                        : isDarkMode 
                        ? 'bg-gray-800 text-green-400' 
                        : 'bg-white text-gray-800'
                    }`}
                  >
                    {log.type === 'error' && <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />}
                    {log.type === 'info' && <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" />}
                    <div className="flex-1">
                      <div className="whitespace-pre-wrap break-words">{log.content}</div>
                      <div className="text-xs opacity-50 mt-1">{log.timestamp}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Console Footer - Stats */}
          <div className={`border-t ${borderColor} px-4 py-2 flex items-center justify-between text-xs ${textColor}`}>
            <div className="flex items-center gap-4">
              <span>Lines: {code.split('\n').length}</span>
              <span>Chars: {code.length}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-1 rounded ${isRunning ? 'bg-green-500/20 text-green-500' : 'bg-gray-500/20 text-gray-500'}`}>
                {isRunning ? '● Running' : '○ Ready'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PyEditor;
