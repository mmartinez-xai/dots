// Level 7: Speed Challenge
// 4x4 grid, maximize squares in 30 seconds

const level7 = {
    title: 'Speed Run',
    description: 'Score 6+ squares in 30 seconds!',
    gridSize: { cols: 4, rows: 4 },
    preDrawnEdges: [],
    targetScore: 6,
    moveLimit: 0,
    timeLimit: 30, // 30 seconds
    aiEnabled: false,
    successMessage: 'Lightning Fast! Goal achieved!',
    failureMessage: 'Too slow! Try to score faster!',
    
    checkGoal: function(playerScores, squares, moveCount, edges) {
        return playerScores[1] >= this.targetScore;
    }
};

