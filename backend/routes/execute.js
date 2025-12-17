const express = require('express');
const Execution = require('../models/Execution');
const Project = require('../models/Project');

const router = express.Router();

// Execute code (no auth required)
router.post('/', async (req, res) => {
  try {
    const { code, language, projectId } = req.body;

    if (!code || !language) {
      return res.status(400).json({ error: 'Code and language are required' });
    }

    let project = null;
    if (projectId) {
      project = await Project.findById(projectId);
      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }
      // If authenticated and project has user, verify ownership
      if (req.user && project.user_id && project.user_id !== req.user.id) {
        return res.status(403).json({ error: 'Access denied' });
      }
    }

    const executionId = await Execution.create(projectId || null, code, language);
    const execution = await Execution.findById(executionId);

    // Simulate code execution (replace with actual execution logic)
    const startTime = Date.now();
    try {
      // TODO: Implement actual code execution based on language
      const output = 'Hello World!'; // Placeholder
      const executionTime = (Date.now() - startTime) / 1000;

      await Execution.updateStatus(executionId, 'completed', output, null, executionTime);
      res.json({
        executionId,
        status: 'completed',
        output,
        executionTime
      });
    } catch (execError) {
      await Execution.updateStatus(executionId, 'error', null, execError.message, 0);
      res.status(400).json({
        executionId,
        status: 'error',
        error: execError.message
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get execution details (no auth required)
router.get('/:id', async (req, res) => {
  try {
    const execution = await Execution.findById(req.params.id);

    if (!execution) {
      return res.status(404).json({ error: 'Execution not found' });
    }

    if (execution.project_id) {
      const project = await Project.findById(execution.project_id);
      // If authenticated user, verify ownership
      if (req.user && project.user_id && project.user_id !== req.user.id) {
        return res.status(403).json({ error: 'Access denied' });
      }
    }

    res.json(execution);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
