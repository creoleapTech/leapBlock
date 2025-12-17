const express = require('express');
const Project = require('../models/Project');
const Execution = require('../models/Execution');

const router = express.Router();

// Get all projects for user (optional auth - if no user, return empty)
router.get('/', async (req, res) => {
  try {
    if (!req.user) {
      return res.json([]);
    }
    const projects = await Project.findByUserId(req.user.id);
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create project (optional auth - guests get temp ID)
router.post('/', async (req, res) => {
  try {
    const { name, description, language } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Project name is required' });
    }

    // If no user, create with null user_id (guest project)
    const userId = req.user?.id || null;
    const projectId = await Project.create(userId, name, description, language);
    const project = await Project.findById(projectId);

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single project (no auth required)
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update project (optional auth - verify ownership if auth required)
router.put('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // If authenticated user, verify ownership
    if (req.user && project.user_id && project.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const { code, name, description } = req.body;

    if (code) {
      await Project.updateCode(req.params.id, code);
    }

    if (name || description) {
      await Project.updateMetadata(req.params.id, name || project.name, description || project.description);
    }

    const updatedProject = await Project.findById(req.params.id);
    res.json(updatedProject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete project (optional auth)
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    if (req.user && project.user_id && project.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    await Project.delete(req.params.id);
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get execution history (no auth required)
router.get('/:id/executions', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const executions = await Execution.findByProjectId(req.params.id);
    res.json(executions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get execution stats (no auth required)
router.get('/:id/stats', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const stats = await Execution.getStats(req.params.id);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
