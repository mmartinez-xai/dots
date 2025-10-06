// Level 9: Asymmetric Grid
// 5x3 grid, achieve a target score

const level9 = {
    title: 'Tall Grid',
    description: 'Score 6+ squares on this asymmetric grid!',
    gridSize: { cols: 3, rows: 5 },
    preDrawnEdges: [
        // Add some edges to make it interesting
        { p1: { row: 0, col: 0 }, p2: { row: 1, col: 0 }, owner: -1 },
        { p1: { row: 2, col: 1 }, p2: { row: 3, col: 1 }, owner: -1 },
        { p1: { row: 1, col: 1 }, p2: { row: 1, col: 2 }, owner: -1 },
    ],
    targetScore: 6,
    moveLimit: 0,
    timeLimit: 0,
    aiEnabled: false,
    successMessage: 'Asymmetric Mastery!',
    failureMessage: 'Score 6 squares to complete!',
    
    checkGoal: function(playerScores, squares, moveCount, edges) {
        return playerScores[1] >= this.targetScore;
    }
};

