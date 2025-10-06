// Level 2: Small Grid Mastery
// 3x3 grid, maximize squares against an AI opponent

const level2 = {
    title: 'AI Battle',
    description: 'Beat the AI! Score more squares than your opponent.',
    gridSize: { cols: 3, rows: 3 },
    preDrawnEdges: [],
    targetScore: 0, // Will check if player beats AI
    moveLimit: 0,
    timeLimit: 0,
    aiEnabled: true,
    successMessage: 'Victory! You beat the AI!',
    failureMessage: 'The AI won this time. Try again!',
    
    checkGoal: function(playerScores, squares, moveCount, edges) {
        // Player 1 must have more squares than AI (player 2)
        return playerScores[1] > playerScores[2];
    }
};

