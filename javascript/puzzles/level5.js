// Level 5: Pattern Completion
// 4x4 grid, form squares in a cross pattern (center + 4 cardinal directions)

const level5 = {
    title: 'Cross Pattern',
    description: 'Complete the center square and at least 3 surrounding it!',
    gridSize: { cols: 4, rows: 4 },
    preDrawnEdges: [],
    targetScore: 4, // Center + 3 adjacent minimum
    moveLimit: 0,
    timeLimit: 0,
    aiEnabled: false,
    successMessage: 'Perfect Pattern!',
    failureMessage: 'Create a cross pattern to win!',
    
    checkGoal: function(playerScores, squares, moveCount, edges) {
        // Check if center square (1,1) is completed and at least 3 adjacent ones
        const centerSquare = squares.find(s => s.row === 1 && s.col === 1);
        if (!centerSquare || centerSquare.owner !== 1) {
            return false;
        }
        
        // Check adjacent squares: top (0,1), bottom (2,1), left (1,0), right (1,2)
        const adjacentPositions = [
            { row: 0, col: 1 }, // top
            { row: 2, col: 1 }, // bottom
            { row: 1, col: 0 }, // left
            { row: 1, col: 2 }  // right
        ];
        
        let adjacentCompleted = 0;
        for (let pos of adjacentPositions) {
            const sq = squares.find(s => s.row === pos.row && s.col === pos.col);
            if (sq && sq.owner === 1) {
                adjacentCompleted++;
            }
        }
        
        return adjacentCompleted >= 3;
    }
};

