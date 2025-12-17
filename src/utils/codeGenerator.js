/**
 * Block-to-Code Generator
 * Converts block structures to executable Python and JavaScript code
 */

export const generatePythonFromBlocks = (blocks) => {
  let pythonCode = '# Auto-generated Python code from Blockly\n';
  pythonCode += 'class Sprite:\n';
  pythonCode += '    def __init__(self):\n';
  pythonCode += '        self.x = 400\n';
  pythonCode += '        self.y = 250\n';
  pythonCode += '        self.rotation = 0\n';
  pythonCode += '        self.size = 1\n';
  pythonCode += '        self.visible = True\n';
  pythonCode += '        self.pen_down = False\n';
  pythonCode += '        self.pen_color = "#FF0000"\n\n';

  pythonCode += '    def move(self, steps):\n';
  pythonCode += '        """Move sprite forward"""\n';
  pythonCode += '        import math\n';
  pythonCode += '        rad = math.radians(self.rotation)\n';
  pythonCode += '        self.x += steps * math.cos(rad)\n';
  pythonCode += '        self.y += steps * math.sin(rad)\n\n';

  pythonCode += '    def turn_right(self, degrees):\n';
  pythonCode += '        """Turn right"""\n';
  pythonCode += '        self.rotation = (self.rotation + degrees) % 360\n\n';

  pythonCode += '    def turn_left(self, degrees):\n';
  pythonCode += '        """Turn left"""\n';
  pythonCode += '        self.rotation = (self.rotation - degrees) % 360\n\n';

  pythonCode += '    def point_direction(self, degrees):\n';
  pythonCode += '        """Point in direction"""\n';
  pythonCode += '        self.rotation = degrees % 360\n\n';

  pythonCode += '    def go_to(self, x, y):\n';
  pythonCode += '        """Go to position"""\n';
  pythonCode += '        self.x = x\n';
  pythonCode += '        self.y = y\n\n';

  pythonCode += '    def say(self, message, duration=2):\n';
  pythonCode += '        """Say something"""\n';
  pythonCode += '        print(f"Sprite says: {message}")\n\n';

  pythonCode += '    def pen_down(self):\n';
  pythonCode += '        """Put pen down"""\n';
  pythonCode += '        self.pen_down = True\n\n';

  pythonCode += '    def pen_up(self):\n';
  pythonCode += '        """Lift pen up"""\n';
  pythonCode += '        self.pen_down = False\n\n';

  pythonCode += '    def set_pen_color(self, color):\n';
  pythonCode += '        """Set pen color"""\n';
  pythonCode += '        self.pen_color = color\n\n';

  pythonCode += '# Main program\n';
  pythonCode += 'sprite = Sprite()\n\n';

  // Generate block commands
  pythonCode += generateBlockCommands(blocks, 'python');

  return pythonCode;
};

export const generateJavaScriptFromBlocks = (blocks) => {
  let jsCode = '// Auto-generated JavaScript code from Blockly\n';
  jsCode += 'class Sprite {\n';
  jsCode += '  constructor() {\n';
  jsCode += '    this.x = 400;\n';
  jsCode += '    this.y = 250;\n';
  jsCode += '    this.rotation = 0;\n';
  jsCode += '    this.size = 1;\n';
  jsCode += '    this.visible = true;\n';
  jsCode += '    this.penDown = false;\n';
  jsCode += '    this.penColor = "#FF0000";\n';
  jsCode += '  }\n\n';

  jsCode += '  move(steps) {\n';
  jsCode += '    const rad = (this.rotation * Math.PI) / 180;\n';
  jsCode += '    this.x += steps * Math.cos(rad);\n';
  jsCode += '    this.y += steps * Math.sin(rad);\n';
  jsCode += '  }\n\n';

  jsCode += '  turnRight(degrees) {\n';
  jsCode += '    this.rotation = (this.rotation + degrees) % 360;\n';
  jsCode += '  }\n\n';

  jsCode += '  turnLeft(degrees) {\n';
  jsCode += '    this.rotation = (this.rotation - degrees) % 360;\n';
  jsCode += '  }\n\n';

  jsCode += '  pointDirection(degrees) {\n';
  jsCode += '    this.rotation = degrees % 360;\n';
  jsCode += '  }\n\n';

  jsCode += '  goTo(x, y) {\n';
  jsCode += '    this.x = x;\n';
  jsCode += '    this.y = y;\n';
  jsCode += '  }\n\n';

  jsCode += '  say(message, duration = 2000) {\n';
  jsCode += '    console.log(`Sprite says: ${message}`);\n';
  jsCode += '  }\n\n';

  jsCode += '  penDown() {\n';
  jsCode += '    this.penDown = true;\n';
  jsCode += '  }\n\n';

  jsCode += '  penUp() {\n';
  jsCode += '    this.penDown = false;\n';
  jsCode += '  }\n\n';

  jsCode += '  setPenColor(color) {\n';
  jsCode += '    this.penColor = color;\n';
  jsCode += '  }\n';
  jsCode += '}\n\n';

  jsCode += '// Main program\n';
  jsCode += 'const sprite = new Sprite();\n\n';

  // Generate block commands
  jsCode += generateBlockCommands(blocks, 'javascript');

  return jsCode;
};

const generateBlockCommands = (blocks, language) => {
  let code = '';
  let indent = '';
  let repeatStack = [];

  blocks.forEach((block, index) => {
    const actionCode = generateBlockCode(block, language, indent);
    code += actionCode;

    // Handle repeat blocks
    if (block.action === 'repeat' && blocks[index + 1]?.isInsideRepeat) {
      indent += '  ';
    }
  });

  return code;
};

const generateBlockCode = (block, language, indent = '') => {
  let code = '';

  if (language === 'python') {
    switch (block.action) {
      case 'move':
        code = `${indent}sprite.move(${block.value})\n`;
        break;
      case 'turn':
        code = `${indent}sprite.turn_right(${Math.abs(block.value)})\n`;
        break;
      case 'point':
        code = `${indent}sprite.point_direction(${block.value})\n`;
        break;
      case 'goto':
        code = `${indent}sprite.go_to(${block.value.x}, ${block.value.y})\n`;
        break;
      case 'say':
        code = `${indent}sprite.say("${block.value}", ${block.duration / 1000})\n`;
        break;
      case 'wait':
        code = `${indent}import time\n${indent}time.sleep(${block.value / 1000})\n`;
        break;
      case 'repeat':
        code = `${indent}for i in range(${block.value}):\n`;
        break;
      case 'penDown':
        code = `${indent}sprite.pen_down()\n`;
        break;
      case 'penUp':
        code = `${indent}sprite.pen_up()\n`;
        break;
      case 'setPenColor':
        code = `${indent}sprite.set_pen_color("${block.value}")\n`;
        break;
      case 'think':
        code = `${indent}print(f"Thinking: {${block.value}}")\n`;
        break;
      case 'changeX':
        code = `${indent}sprite.x += ${block.value}\n`;
        break;
      case 'changeY':
        code = `${indent}sprite.y += ${block.value}\n`;
        break;
      case 'changeSize':
        code = `${indent}sprite.size += ${block.value / 100}\n`;
        break;
      default:
        code = `${indent}# ${block.label}\n`;
    }
  } else if (language === 'javascript') {
    switch (block.action) {
      case 'move':
        code = `${indent}sprite.move(${block.value});\n`;
        break;
      case 'turn':
        code = `${indent}sprite.turnRight(${Math.abs(block.value)});\n`;
        break;
      case 'point':
        code = `${indent}sprite.pointDirection(${block.value});\n`;
        break;
      case 'goto':
        code = `${indent}sprite.goTo(${block.value.x}, ${block.value.y});\n`;
        break;
      case 'say':
        code = `${indent}sprite.say("${block.value}", ${block.duration});\n`;
        break;
      case 'wait':
        code = `${indent}await new Promise(resolve => setTimeout(resolve, ${block.value}));\n`;
        break;
      case 'repeat':
        code = `${indent}for (let i = 0; i < ${block.value}; i++) {\n`;
        break;
      case 'penDown':
        code = `${indent}sprite.penDown();\n`;
        break;
      case 'penUp':
        code = `${indent}sprite.penUp();\n`;
        break;
      case 'setPenColor':
        code = `${indent}sprite.setPenColor("${block.value}");\n`;
        break;
      case 'think':
        code = `${indent}console.log(\`Thinking: ${block.value}\`);\n`;
        break;
      case 'changeX':
        code = `${indent}sprite.x += ${block.value};\n`;
        break;
      case 'changeY':
        code = `${indent}sprite.y += ${block.value};\n`;
        break;
      case 'changeSize':
        code = `${indent}sprite.size += ${block.value / 100};\n`;
        break;
      default:
        code = `${indent}// ${block.label}\n`;
    }
  }

  return code;
};

/**
 * Execute generated code
 */
export const executeCode = async (code, language = 'python') => {
  try {
    if (language === 'python') {
      // In production, send to Python executor backend
      console.log('Executing Python:', code);
      return { success: true, output: 'Code executed' };
    } else if (language === 'javascript') {
      // Execute JavaScript directly
      const result = eval(code);
      console.log('JavaScript execution result:', result);
      return { success: true, output: 'Code executed' };
    }
  } catch (error) {
    console.error('Execution error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Download code as file
 */
export const downloadCode = (code, filename = 'program', language = 'python') => {
  const extension = language === 'python' ? 'py' : 'js';
  const element = document.createElement('a');
  const file = new Blob([code], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = `${filename}.${extension}`;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

export default {
  generatePythonFromBlocks,
  generateJavaScriptFromBlocks,
  executeCode,
  downloadCode
};
