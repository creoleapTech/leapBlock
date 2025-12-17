import * as Blockly from 'blockly';
import { pythonGenerator } from 'blockly/python';

/**
 * Initialize Blockly with custom blocks and generators
 */
export const initializeBlockly = () => {
  // Define custom motion blocks
  Blockly.Blocks['motion_move'] = {
    init: function() {
      this.appendValueInput('STEPS')
        .setCheck('Number')
        .appendField('Move');
      this.appendDummyInput()
        .appendField('steps');
      this.setInputsInline(true);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(74);
      this.setTooltip('Move the sprite forward');
      this.setHelpUrl('');
    }
  };

  pythonGenerator.forBlock['motion_move'] = function(block) {
    const steps = pythonGenerator.valueToCode(block, 'STEPS', pythonGenerator.ORDER_ATOMIC) || '10';
    return `sprite.move(${steps})\n`;
  };

  // Define custom turn blocks
  Blockly.Blocks['motion_turn'] = {
    init: function() {
      this.appendDummyInput()
        .appendField('Turn')
        .appendField(new Blockly.FieldDropdown([['right', 'RIGHT'], ['left', 'LEFT']]), 'DIRECTION');
      this.appendValueInput('DEGREES')
        .setCheck('Number')
        .appendField('by');
      this.appendDummyInput()
        .appendField('degrees');
      this.setInputsInline(true);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(74);
      this.setTooltip('Turn the sprite');
      this.setHelpUrl('');
    }
  };

  pythonGenerator.forBlock['motion_turn'] = function(block) {
    const direction = block.getFieldValue('DIRECTION');
    const degrees = pythonGenerator.valueToCode(block, 'DEGREES', pythonGenerator.ORDER_ATOMIC) || '90';
    const method = direction === 'RIGHT' ? 'turn_right' : 'turn_left';
    return `sprite.${method}(${degrees})\n`;
  };

  // Define looks/say block
  Blockly.Blocks['looks_say'] = {
    init: function() {
      this.appendValueInput('MESSAGE')
        .setCheck('String')
        .appendField('Say');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(160);
      this.setTooltip('Make the sprite say something');
      this.setHelpUrl('');
    }
  };

  pythonGenerator.forBlock['looks_say'] = function(block) {
    const message = pythonGenerator.valueToCode(block, 'MESSAGE', pythonGenerator.ORDER_ATOMIC) || '"Hello"';
    return `sprite.say(${message})\n`;
  };

  // Define looks/change_color block
  Blockly.Blocks['looks_change_color'] = {
    init: function() {
      this.appendValueInput('COLOR')
        .setCheck('Colour')
        .appendField('Change color to');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(160);
      this.setTooltip('Change sprite color');
      this.setHelpUrl('');
    }
  };

  pythonGenerator.forBlock['looks_change_color'] = function(block) {
    const color = pythonGenerator.valueToCode(block, 'COLOR', pythonGenerator.ORDER_ATOMIC) || '"#FF0000"';
    return `sprite.set_color(${color})\n`;
  };

  // Define control/repeat block
  Blockly.Blocks['control_repeat'] = {
    init: function() {
      this.appendValueInput('TIMES')
        .setCheck('Number')
        .appendField('Repeat');
      this.appendDummyInput()
        .appendField('times');
      this.appendStatementInput('DO')
        .appendField('do');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(230);
      this.setTooltip('Repeat actions');
      this.setHelpUrl('');
    }
  };

  pythonGenerator.forBlock['control_repeat'] = function(block) {
    const times = pythonGenerator.valueToCode(block, 'TIMES', pythonGenerator.ORDER_ATOMIC) || '10';
    const statements = pythonGenerator.statementToCode(block, 'DO');
    return `for i in range(${times}):\n${statements}`;
  };

  // Define control/if block
  Blockly.Blocks['control_if'] = {
    init: function() {
      this.appendValueInput('CONDITION')
        .setCheck('Boolean')
        .appendField('If');
      this.appendStatementInput('DO')
        .appendField('then');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(230);
      this.setTooltip('If condition is true');
      this.setHelpUrl('');
    }
  };

  pythonGenerator.forBlock['control_if'] = function(block) {
    const condition = pythonGenerator.valueToCode(block, 'CONDITION', pythonGenerator.ORDER_ATOMIC) || 'True';
    const statements = pythonGenerator.statementToCode(block, 'DO');
    return `if ${condition}:\n${statements}`;
  };

  // Define event/on_start block
  Blockly.Blocks['event_on_start'] = {
    init: function() {
      this.appendDummyInput()
        .appendField('When program starts');
      this.appendStatementInput('DO')
        .appendField('do');
      this.setColour(45);
      this.setTooltip('Code to run when program starts');
      this.setHelpUrl('');
    }
  };

  pythonGenerator.forBlock['event_on_start'] = function(block) {
    const statements = pythonGenerator.statementToCode(block, 'DO');
    return `def on_start():\n${statements}\n\non_start()\n`;
  };

  // Define math/number block
  Blockly.Blocks['math_number'] = {
    init: function() {
      this.appendDummyInput()
        .appendField(new Blockly.FieldNumber(0), 'NUM');
      this.setOutput(true, 'Number');
      this.setColour(230);
      this.setTooltip('A number');
    }
  };

  pythonGenerator.forBlock['math_number'] = function(block) {
    const code = Number(block.getFieldValue('NUM'));
    return [code, pythonGenerator.ORDER_ATOMIC];
  };

  // Define text block
  Blockly.Blocks['text'] = {
    init: function() {
      this.appendDummyInput()
        .appendField(new Blockly.FieldTextInput('Hello'), 'TEXT');
      this.setOutput(true, 'String');
      this.setColour(160);
      this.setTooltip('A text string');
    }
  };

  pythonGenerator.forBlock['text'] = function(block) {
    const code = `"${block.getFieldValue('TEXT')}"`;
    return [code, pythonGenerator.ORDER_ATOMIC];
  };

  // Define color block
  Blockly.Blocks['colour_picker'] = {
    init: function() {
      this.appendDummyInput()
        .appendField(new Blockly.FieldTextInput('#ff0000'), 'COLOUR');
      this.setOutput(true, 'Colour');
      this.setColour(20);
      this.setTooltip('A color');
    }
  };

  pythonGenerator.forBlock['colour_picker'] = function(block) {
    const code = `"${block.getFieldValue('COLOUR')}"`;
    return [code, pythonGenerator.ORDER_ATOMIC];
  };

  // Define comparison block
  Blockly.Blocks['logic_compare'] = {
    init: function() {
      this.appendValueInput('A')
        .setCheck(['Number', 'String']);
      this.appendDummyInput()
        .appendField(new Blockly.FieldDropdown([
          ['=', 'EQ'],
          ['≠', 'NEQ'],
          ['<', 'LT'],
          ['≤', 'LTE'],
          ['>', 'GT'],
          ['≥', 'GTE']
        ]), 'OP');
      this.appendValueInput('B')
        .setCheck(['Number', 'String']);
      this.setInputsInline(true);
      this.setOutput(true, 'Boolean');
      this.setColour(210);
      this.setTooltip('Compare two values');
    }
  };

  pythonGenerator.forBlock['logic_compare'] = function(block) {
    const a = pythonGenerator.valueToCode(block, 'A', pythonGenerator.ORDER_ATOMIC) || '0';
    const op = block.getFieldValue('OP');
    const b = pythonGenerator.valueToCode(block, 'B', pythonGenerator.ORDER_ATOMIC) || '0';
    
    const operators = {
      'EQ': '==',
      'NEQ': '!=',
      'LT': '<',
      'LTE': '<=',
      'GT': '>',
      'GTE': '>='
    };
    
    const code = `${a} ${operators[op]} ${b}`;
    return [code, pythonGenerator.ORDER_COMPARISON];
  };
};

/**
 * Generate Python code from Blockly workspace
 */
export const generatePythonCode = (workspace) => {
  try {
    const code = pythonGenerator.workspaceToCode(workspace);
    return code;
  } catch (error) {
    console.error('Error generating code:', error);
    return '';
  }
};

/**
 * Generate JavaScript code from Blockly workspace
 */
export const generateJavaScriptCode = (workspace) => {
  try {
    const { javascriptGenerator } = require('blockly/javascript');
    const code = javascriptGenerator.workspaceToCode(workspace);
    return code;
  } catch (error) {
    console.error('Error generating code:', error);
    return '';
  }
};

/**
 * Export workspace as XML
 */
export const exportWorkspaceXML = (workspace) => {
  return Blockly.Xml.workspaceToDom(workspace);
};

/**
 * Import workspace from XML
 */
export const importWorkspaceXML = (workspace, xmlDom) => {
  try {
    Blockly.Xml.domToWorkspace(xmlDom, workspace);
    return true;
  } catch (error) {
    console.error('Error importing workspace:', error);
    return false;
  }
};

/**
 * Get all blocks from workspace
 */
export const getBlocksFromWorkspace = (workspace) => {
  return workspace.getAllBlocks(false);
};

/**
 * Clear workspace
 */
export const clearWorkspace = (workspace) => {
  workspace.clear();
};

/**
 * Save workspace to localStorage
 */
export const saveWorkspaceToStorage = (workspace, key = 'blockly_workspace') => {
  const xml = Blockly.Xml.workspaceToDom(workspace);
  const xmlText = Blockly.Xml.domToText(xml);
  localStorage.setItem(key, xmlText);
};

/**
 * Load workspace from localStorage
 */
export const loadWorkspaceFromStorage = (workspace, key = 'blockly_workspace') => {
  try {
    const xmlText = localStorage.getItem(key);
    if (xmlText) {
      const xml = Blockly.Xml.textToDom(xmlText);
      Blockly.Xml.domToWorkspace(xml, workspace);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error loading workspace:', error);
    return false;
  }
};

export default {
  initializeBlockly,
  generatePythonCode,
  generateJavaScriptCode,
  exportWorkspaceXML,
  importWorkspaceXML,
  getBlocksFromWorkspace,
  clearWorkspace,
  saveWorkspaceToStorage,
  loadWorkspaceFromStorage
};
