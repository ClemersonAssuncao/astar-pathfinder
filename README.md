# 🎯 A* Pathfinder

Interactive application to visualize the A* pathfinding algorithm with a graphical interface for drawing obstacles.

## 🚀 Features

- ✨ Interactive graphical interface with HTML5 Canvas
- 🖱️ Draw obstacles with click and drag
- 🟢 Define start point
- 🔴 Define end point
- 🔍 Visualize the path found by A*
- ⚙️ Configurable grid (10x10 to 50x50)
- 🎨 Modern and responsive interface

## 📋 Prerequisites

- Node.js 22 or higher

## 🔧 Installation

1. Clone the repository or navigate to the project folder:
```bash
cd astar-pathfinder
```

2. Install dependencies:
```bash
npm install
```

## ▶️ How to Use

1. Start the server:
```bash
npm start
```

2. Open your browser and go to:
```
http://localhost:3000
```

## 🎮 Usage Instructions

1. **Draw obstacles**: Select "Obstacle" mode and click/drag on the grid
2. **Set start**: Click on "Start" mode and click on a cell
3. **Set end**: Click on "End" mode and click on a cell
4. **Find path**: Click "Find Path" to execute A*
5. **Clear**: Use the buttons to clear the path or the entire grid

## 🛠️ Development

For development mode with auto-reload:
```bash
npm run dev
```

## 📁 Project Structure

```
astar-pathfinder/
├── astar.js          # A* algorithm implementation
├── server.js         # Express server
├── package.json      # Project configuration
├── public/
│   ├── index.html    # HTML interface
│   ├── styles.css    # Styles
│   └── app.js        # Frontend logic
└── README.md         # This file
```

## 🧮 A* Algorithm

The A* algorithm uses:
- **Manhattan distance** as heuristic
- **4-directional movement** (up, down, left, right)
- **Optimized search** with open and closed lists

## 📝 License

MIT
