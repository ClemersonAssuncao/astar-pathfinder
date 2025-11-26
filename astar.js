/**
 * A* algorithm implementation to find the shortest path
 */

class Node {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.g = 0; // Cost from start to this node
    this.h = 0; // Heuristic (estimated cost to end)
    this.f = 0; // Total cost (g + h)
    this.parent = null;
  }
}

/**
 * Calculate heuristic distance between two points (Manhattan distance)
 */
function heuristic(nodeA, nodeB) {
  return Math.abs(nodeA.x - nodeB.x) + Math.abs(nodeA.y - nodeB.y);
}

/**
 * Get valid neighbors of a node
 */
function getNeighbors(node, grid, rows, cols) {
  const neighbors = [];
  const directions = [
    { x: 0, y: -1 }, // up
    { x: 1, y: 0 },  // right
    { x: 0, y: 1 },  // down
    { x: -1, y: 0 }  // left
  ];

  for (const dir of directions) {
    const newX = node.x + dir.x;
    const newY = node.y + dir.y;

    // Check if within bounds
    if (newX >= 0 && newX < cols && newY >= 0 && newY < rows) {
      // Check if not an obstacle
      if (grid[newY][newX] !== 1) {
        neighbors.push(new Node(newX, newY));
      }
    }
  }

  return neighbors;
}

/**
 * Reconstruct path from end node
 */
function reconstructPath(endNode) {
  const path = [];
  let current = endNode;

  while (current !== null) {
    path.unshift({ x: current.x, y: current.y });
    current = current.parent;
  }

  return path;
}

/**
 * A* Algorithm
 * @param {Array} grid - 2D grid where 0 = free, 1 = obstacle
 * @param {Object} start - Start position {x, y}
 * @param {Object} end - End position {x, y}
 * @returns {Array} Path found or null if no path exists
 */
export function astar(grid, start, end) {
  const rows = grid.length;
  const cols = grid[0].length;

  // Validate positions
  if (grid[start.y][start.x] === 1 || grid[end.y][end.x] === 1) {
    return null; // Start or end is on an obstacle
  }

  const startNode = new Node(start.x, start.y);
  const endNode = new Node(end.x, end.y);

  const openList = [startNode];
  const closedList = new Set();

  while (openList.length > 0) {
    // Find node with lowest f in open list
    let currentIndex = 0;
    for (let i = 1; i < openList.length; i++) {
      if (openList[i].f < openList[currentIndex].f) {
        currentIndex = i;
      }
    }

    const current = openList[currentIndex];

    // Reached destination
    if (current.x === endNode.x && current.y === endNode.y) {
      return reconstructPath(current);
    }

    // Move current node from open to closed list
    openList.splice(currentIndex, 1);
    closedList.add(`${current.x},${current.y}`);

    // Examine neighbors
    const neighbors = getNeighbors(current, grid, rows, cols);

    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.x},${neighbor.y}`;

      // Ignore if already in closed list
      if (closedList.has(neighborKey)) {
        continue;
      }

      // Calculate g cost
      const tentativeG = current.g + 1;

      // Check if neighbor is already in open list
      const existingNode = openList.find(
        n => n.x === neighbor.x && n.y === neighbor.y
      );

      if (!existingNode) {
        // New node
        neighbor.g = tentativeG;
        neighbor.h = heuristic(neighbor, endNode);
        neighbor.f = neighbor.g + neighbor.h;
        neighbor.parent = current;
        openList.push(neighbor);
      } else if (tentativeG < existingNode.g) {
        // Better path found
        existingNode.g = tentativeG;
        existingNode.f = existingNode.g + existingNode.h;
        existingNode.parent = current;
      }
    }
  }

  // No path found
  return null;
}
