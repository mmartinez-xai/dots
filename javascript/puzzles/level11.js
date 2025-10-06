// Level 11: Corner Challenge
// 4x4 grid, complete all corner squares

const level11 = {
    title: 'Corner Master',
    description: 'Complete all 4 corner squares!',
    gridSize: { cols: 4, rows: 4 },
    preDrawnEdges: [
        // Add some middle edges to make it interesting
        { p1: { row: 1, col: 1 }, p2: { row: 1, col: 2 }, owner: -1 },
        { p1: { row: 2, col: 1 }, p2: { row: 2, col: 2 }, owner: -1 },
        { p1: { row: 1, col: 1 }, p2: { row: 2, col: 1 }, owner: -1 },
        { p1: { row: 1, col: 2 }, p2: { row: 2, col: 2 }, owner: -1 },
    ],
    targetScore: 4,
    moveLimit: 0,
    timeLimit: 0,
    aiEnabled: false,
    successMessage: 'All Corners Conquered!',
    failureMessage: 'Complete all 4 corner squares!',
    
    checkGoal: function(playerScores, squares, moveCount, edges) {
        // Check if all four corner squares are completed by player 1
        const cornerPositions = [
            { row: 0, col: 0 }, // top-left
            { row: 0, col: 2 }, // top-right
            { row: 2, col: 0 }, // bottom-left
            { row: 2, col: 2 }  // bottom-right
        ];
        
        for (let pos of cornerPositions) {
            const square = squares.find(s => s.row === pos.row && s.col === pos.col);
            if (!square || square.owner !== 1) {
                return false;
            }
        }
        
        return true;
    }
};

