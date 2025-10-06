// Level 10: Strategic Setup
// 4x4 grid with strategic pre-drawn edges

const level10 = {
    title: 'Strategic Play',
    description: 'Navigate the pre-drawn edges. Score 7+ squares!',
    gridSize: { cols: 4, rows: 4 },
    preDrawnEdges: [
        // Create an interesting pattern
        { p1: { row: 0, col: 0 }, p2: { row: 0, col: 1 }, owner: -1 },
        { p1: { row: 0, col: 1 }, p2: { row: 0, col: 2 }, owner: -1 },
        { p1: { row: 0, col: 2 }, p2: { row: 0, col: 3 }, owner: -1 },
        { p1: { row: 0, col: 0 }, p2: { row: 1, col: 0 }, owner: -1 },
        { p1: { row: 0, col: 3 }, p2: { row: 1, col: 3 }, owner: -1 },
        { p1: { row: 2, col: 0 }, p2: { row: 3, col: 0 }, owner: -1 },
        { p1: { row: 2, col: 3 }, p2: { row: 3, col: 3 }, owner: -1 },
        { p1: { row: 3, col: 0 }, p2: { row: 3, col: 1 }, owner: -1 },
        { p1: { row: 3, col: 1 }, p2: { row: 3, col: 2 }, owner: -1 },
        { p1: { row: 3, col: 2 }, p2: { row: 3, col: 3 }, owner: -1 },
    ],
    targetScore: 7,
    moveLimit: 0,
    timeLimit: 0,
    aiEnabled: false,
    successMessage: 'Strategic Genius!',
    failureMessage: 'Need 7 squares. Plan carefully!',
    
    checkGoal: function(playerScores, squares, moveCount, edges) {
        return playerScores[1] >= this.targetScore;
    }
};

