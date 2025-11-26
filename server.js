import express from 'express';
import { astar } from './astar.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Route to calculate path using A*
app.post('/api/findpath', (req, res) => {
  try {
    const { grid, start, end } = req.body;

    // Validate data
    if (!grid || !start || !end) {
      return res.status(400).json({ error: 'Grid, start and end are required' });
    }

    // Execute A* algorithm
    const path = astar(grid, start, end);

    if (path === null) {
      return res.json({ 
        success: false, 
        message: 'No path found',
        path: null 
      });
    }

    return res.json({ 
      success: true, 
      message: 'Path found',
      path 
    });

  } catch (error) {
    console.error('Error processing:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Main route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📍 Access the A* visualizer in your browser`);
});
