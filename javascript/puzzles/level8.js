// Level 8: Large Grid
// 6x6 grid, maximize score

const level8 = {
    title: 'Big Grid',
    description: 'Score 15+ squares on this large grid!',
    gridSize: { cols: 6, rows: 6 },
    preDrawnEdges: [],
    targetScore: 15,
    moveLimit: 0,
    timeLimit: 0,
    aiEnabled: false,
    successMessage: 'Master of the Large Grid!',
    failureMessage: 'You need 15 squares to win!',
    
    checkGoal: function(playerScores, squares, moveCount, edges) {
        return playerScores[1] >= this.targetScore;
    }
};

