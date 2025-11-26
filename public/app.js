// Canvas and grid settings
const canvas = document.getElementById('gridCanvas');
const ctx = canvas.getContext('2d');

let gridSize = 30;
let cellSize = 20;
let canvasSize = gridSize * cellSize;

canvas.width = canvasSize;
canvas.height = canvasSize;

// Grid states
let grid = [];
let startPos = null;
let endPos = null;
let currentPath = [];
let currentMode = 'obstacle';
let isDrawing = false;

// Colors
const COLORS = {
    empty: '#ffffff',
    obstacle: '#333333',
    start: '#4CAF50',
    end: '#f44336',
    path: '#FFD700',
    grid: '#dddddd'
};

// Initialize grid
function initGrid() {
    grid = [];
    for (let y = 0; y < gridSize; y++) {
        grid[y] = [];
        for (let x = 0; x < gridSize; x++) {
            grid[y][x] = 0; // 0 = empty, 1 = obstacle
        }
    }
    startPos = null;
    endPos = null;
    currentPath = [];
}

// Draw grid
function drawGrid() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw cells
    for (let y = 0; y < gridSize; y++) {
        for (let x = 0; x < gridSize; x++) {
            let color = COLORS.empty;

            // Check if it's part of the path
            const isInPath = currentPath.some(p => p.x === x && p.y === y);
            
            if (startPos && startPos.x === x && startPos.y === y) {
                color = COLORS.start;
            } else if (endPos && endPos.x === x && endPos.y === y) {
                color = COLORS.end;
            } else if (isInPath) {
                color = COLORS.path;
            } else if (grid[y][x] === 1) {
                color = COLORS.obstacle;
            }

            ctx.fillStyle = color;
            ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);

            // Draw cell border
            ctx.strokeStyle = COLORS.grid;
            ctx.strokeRect(x * cellSize, y * cellSize, cellSize, cellSize);
        }
    }
}

// Get grid position from click
function getGridPosition(event) {
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((event.clientX - rect.left) / cellSize);
    const y = Math.floor((event.clientY - rect.top) / cellSize);

    if (x >= 0 && x < gridSize && y >= 0 && y < gridSize) {
        return { x, y };
    }
    return null;
}

// Handle grid drawing
function handleGridClick(event) {
    const pos = getGridPosition(event);
    if (!pos) return;

    const { x, y } = pos;

    switch (currentMode) {
        case 'obstacle':
            if ((!startPos || startPos.x !== x || startPos.y !== y) &&
                (!endPos || endPos.x !== x || endPos.y !== y)) {
                grid[y][x] = 1;
            }
            break;

        case 'start':
            startPos = { x, y };
            grid[y][x] = 0; // Remove obstacle if any
            break;

        case 'end':
            endPos = { x, y };
            grid[y][x] = 0; // Remove obstacle if any
            break;

        case 'erase':
            grid[y][x] = 0;
            if (startPos && startPos.x === x && startPos.y === y) {
                startPos = null;
            }
            if (endPos && endPos.x === x && endPos.y === y) {
                endPos = null;
            }
            break;
    }

    currentPath = []; // Clear path when grid is modified
    drawGrid();
}

// Canvas event listeners
canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    handleGridClick(e);
});

canvas.addEventListener('mousemove', (e) => {
    if (isDrawing && (currentMode === 'obstacle' || currentMode === 'erase')) {
        handleGridClick(e);
    }
});

canvas.addEventListener('mouseup', () => {
    isDrawing = false;
});

canvas.addEventListener('mouseleave', () => {
    isDrawing = false;
});

// Mode buttons
document.getElementById('modeObstacle').addEventListener('click', () => {
    setMode('obstacle');
});

document.getElementById('modeStart').addEventListener('click', () => {
    setMode('start');
});

document.getElementById('modeEnd').addEventListener('click', () => {
    setMode('end');
});

document.getElementById('modeErase').addEventListener('click', () => {
    setMode('erase');
});

function setMode(mode) {
    currentMode = mode;
    document.querySelectorAll('.button-group .btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`mode${mode.charAt(0).toUpperCase() + mode.slice(1)}`).classList.add('active');
}

// Find path
document.getElementById('findPath').addEventListener('click', async () => {
    if (!startPos || !endPos) {
        showMessage('Please define start and end points!', 'error');
        return;
    }

    try {
        const response = await fetch('/api/findpath', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                grid: grid,
                start: startPos,
                end: endPos
            })
        });

        const data = await response.json();

        if (data.success && data.path) {
            currentPath = data.path;
            drawGrid();
            showMessage(`Path found! ${data.path.length} steps`, 'success');
        } else {
            showMessage(data.message || 'No path found!', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error finding path', 'error');
    }
});

// Clear path
document.getElementById('clearPath').addEventListener('click', () => {
    currentPath = [];
    drawGrid();
    showMessage('Path cleared', 'info');
});

// Clear all
document.getElementById('clearAll').addEventListener('click', () => {
    initGrid();
    drawGrid();
    showMessage('Grid cleared', 'info');
});

// Grid size control
document.getElementById('gridSize').addEventListener('input', (e) => {
    const newSize = parseInt(e.target.value);
    document.getElementById('gridSizeValue').textContent = newSize;
    
    gridSize = newSize;
    canvasSize = gridSize * cellSize;
    canvas.width = canvasSize;
    canvas.height = canvasSize;
    
    initGrid();
    drawGrid();
});

// Show message
function showMessage(text, type) {
    const messageEl = document.getElementById('message');
    messageEl.textContent = text;
    messageEl.className = `message show ${type}`;
    
    setTimeout(() => {
        messageEl.classList.remove('show');
    }, 3000);
}

// Initialize
initGrid();
drawGrid();
