// Level 6: Perfect Chain
// 4x4 grid, claim all squares without letting AI get any

const level6 = {
    title: 'Perfect Game',
    description: 'Claim all 9 squares - don\'t give any away!',
    gridSize: { cols: 4, rows: 4 },
    preDrawnEdges: [],
    targetScore: 9,
    moveLimit: 0,
    timeLimit: 0,
    aiEnabled: false,
    successMessage: 'Flawless Victory! All squares claimed!',
    failureMessage: 'You must claim all 9 squares!',
    
    checkGoal: function(playerScores, squares, moveCount, edges) {
        // All squares must belong to player 1
        const allSquaresOwned = squares.every(sq => sq.owner === 1);
        return allSquaresOwned && playerScores[1] === this.targetScore;
    }
};

