// Level 3: Pre-filled Puzzle
// 4x4 grid with some edges pre-drawn, complete all squares

const level3 = {
    title: 'Pre-filled Grid',
    description: 'Complete all 9 squares with pre-drawn edges!',
    gridSize: { cols: 4, rows: 4 },
    preDrawnEdges: [
        // Top row edges
        { p1: { row: 0, col: 0 }, p2: { row: 0, col: 1 }, owner: -1 },
        { p1: { row: 0, col: 2 }, p2: { row: 0, col: 3 }, owner: -1 },
        // Middle horizontal edges
        { p1: { row: 1, col: 0 }, p2: { row: 1, col: 1 }, owner: -1 },
        { p1: { row: 2, col: 2 }, p2: { row: 2, col: 3 }, owner: -1 },
        // Some vertical edges
        { p1: { row: 0, col: 1 }, p2: { row: 1, col: 1 }, owner: -1 },
        { p1: { row: 1, col: 2 }, p2: { row: 2, col: 2 }, owner: -1 },
    ],
    targetScore: 9, // All squares
    moveLimit: 0,
    timeLimit: 0,
    aiEnabled: false,
    successMessage: 'Perfect! All squares completed!',
    failureMessage: 'Complete all 9 squares to win!',
    
    checkGoal: function(playerScores, squares, moveCount, edges) {
        return playerScores[1] >= this.targetScore;
    }
};

