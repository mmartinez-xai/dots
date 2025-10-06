// Level 1: Basic Score Challenge
// 4x4 grid, score at least 5 squares

const level1 = {
    title: 'Basic Challenge',
    description: 'Score at least 5 squares to win!',
    gridSize: { cols: 4, rows: 4 },
    preDrawnEdges: [],
    targetScore: 5,
    moveLimit: 0, // No move limit
    timeLimit: 0, // No time limit
    aiEnabled: false,
    successMessage: 'Well Done! You scored 5+ squares!',
    failureMessage: 'Keep trying! You need 5 squares.',
    
    checkGoal: function(playerScores, squares, moveCount, edges) {
        return playerScores[1] >= this.targetScore;
    }
};

