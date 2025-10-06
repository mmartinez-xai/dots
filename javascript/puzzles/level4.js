// Level 4: Limited Moves
// 5x5 grid, complete 8 squares in 20 moves

const level4 = {
    title: 'Move Limit',
    description: 'Score 8 squares in 20 moves or less!',
    gridSize: { cols: 5, rows: 5 },
    preDrawnEdges: [],
    targetScore: 8,
    moveLimit: 20,
    timeLimit: 0,
    aiEnabled: false,
    successMessage: 'Excellent efficiency! Goal reached!',
    failureMessage: 'Need 8 squares within 20 moves!',
    
    checkGoal: function(playerScores, squares, moveCount, edges) {
        return playerScores[1] >= this.targetScore && moveCount <= this.moveLimit;
    }
};

