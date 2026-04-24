const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/projects.json');

// Helper: read projects from file
function readProjects() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(raw);
}

// Helper: write projects to file
function writeProjects(projects) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(projects, null, 2));
}

// Helper: generate unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

// GET all projects
router.get('/', (req, res) => {
  try {
    const projects = readProjects();
    res.json({ success: true, data: projects });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch projects' });
  }
});

// GET single project by ID
router.get('/:id', (req, res) => {
  try {
    const projects = readProjects();
    const project = projects.find(p => p.id === req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }
    res.json({ success: true, data: project });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch project' });
  }
});

// POST create new project
router.post('/', (req, res) => {
  try {
    const { title, description, tools, studentName, githubLink, status } = req.body;

    if (!title || !description || !tools || !studentName) {
      return res.status(400).json({
        success: false,
        error: 'Title, description, tools, and student name are required'
      });
    }

    const projects = readProjects();
    const newProject = {
      id: generateId(),
      title: title.trim(),
      description: description.trim(),
      tools: tools.trim(),
      studentName: studentName.trim(),
      githubLink: githubLink ? githubLink.trim() : '',
      status: status || 'In Progress',
      createdAt: new Date().toISOString()
    };

    projects.push(newProject);
    writeProjects(projects);

    res.status(201).json({ success: true, data: newProject });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to create project' });
  }
});

// PUT update project
router.put('/:id', (req, res) => {
  try {
    const projects = readProjects();
    const index = projects.findIndex(p => p.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }

    const { title, description, tools, studentName, githubLink, status } = req.body;

    if (!title || !description || !tools || !studentName) {
      return res.status(400).json({
        success: false,
        error: 'Title, description, tools, and student name are required'
      });
    }

    projects[index] = {
      ...projects[index],
      title: title.trim(),
      description: description.trim(),
      tools: tools.trim(),
      studentName: studentName.trim(),
      githubLink: githubLink ? githubLink.trim() : '',
      status: status || projects[index].status,
      updatedAt: new Date().toISOString()
    };

    writeProjects(projects);
    res.json({ success: true, data: projects[index] });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to update project' });
  }
});

// DELETE project
router.delete('/:id', (req, res) => {
  try {
    const projects = readProjects();
    const index = projects.findIndex(p => p.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }

    const deleted = projects.splice(index, 1)[0];
    writeProjects(projects);

    res.json({ success: true, data: deleted });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to delete project' });
  }
});

module.exports = router;
