// Level 12: Efficiency Master
// 4x4 grid, score 8+ squares in 15 moves with AI opponent

const level12 = {
    title: 'Ultimate Challenge',
    description: 'Score 8+ squares in 15 moves vs AI!',
    gridSize: { cols: 4, rows: 4 },
    preDrawnEdges: [
        // A few strategic pre-drawn edges
        { p1: { row: 1, col: 1 }, p2: { row: 1, col: 2 }, owner: -1 },
        { p1: { row: 2, col: 1 }, p2: { row: 2, col: 2 }, owner: -1 },
    ],
    targetScore: 8,
    moveLimit: 15,
    timeLimit: 0,
    aiEnabled: true,
    successMessage: 'LEGENDARY! You are a Dots & Boxes Master!',
    failureMessage: 'This is tough! Keep practicing!',
    
    checkGoal: function(playerScores, squares, moveCount, edges) {
        // Player must score 8+ squares and beat the AI, within move limit
        return playerScores[1] >= this.targetScore && 
               playerScores[1] > playerScores[2] &&
               moveCount <= this.moveLimit;
    }
};

