// Game States
const STATE_MENU = 'menu';
const STATE_INSTRUCTIONS = 'instructions';
const STATE_PLAYING = 'playing';
const STATE_COMPLETE = 'complete';

// Game variables
let gameState = STATE_MENU;
let currentPuzzle = null;
let gridSize = { cols: 4, rows: 4 }; // Number of dots
let cellSize = 80;
let dotRadius = 8;
let edgeWidth = 6;
let gridOffset = { x: 0, y: 0 };

// Game data structures
let dots = [];
let edges = [];
let squares = [];
let currentPlayer = 1; // 1 = player, 2 = AI/player2
let playerScores = [0, 0]; // Index 0 unused, 1 = player1, 2 = player2
let moveCount = 0;
let startTime = 0;
let timeLimit = 0; // 0 = no limit

// UI elements
let menuButtons = [];
let backButton = null;
let restartButton = null;

// Puzzle registry - all available puzzles
const PUZZLES = [];

    function setup() {
    createCanvas(600, 600);
    textAlign(CENTER, CENTER);
    textFont('Arial');
    
    // Register all puzzles
    if (typeof level1 !== 'undefined') PUZZLES.push(level1);
    if (typeof level2 !== 'undefined') PUZZLES.push(level2);
    if (typeof level3 !== 'undefined') PUZZLES.push(level3);
    if (typeof level4 !== 'undefined') PUZZLES.push(level4);
    if (typeof level5 !== 'undefined') PUZZLES.push(level5);
    if (typeof level6 !== 'undefined') PUZZLES.push(level6);
    if (typeof level7 !== 'undefined') PUZZLES.push(level7);
    if (typeof level8 !== 'undefined') PUZZLES.push(level8);
    if (typeof level9 !== 'undefined') PUZZLES.push(level9);
    if (typeof level10 !== 'undefined') PUZZLES.push(level10);
    if (typeof level11 !== 'undefined') PUZZLES.push(level11);
    if (typeof level12 !== 'undefined') PUZZLES.push(level12);
    
    createMenuButtons();
    }

    function draw() {
    background(240);
    
    if (gameState === STATE_MENU) {
        drawMenu();
    } else if (gameState === STATE_INSTRUCTIONS) {
        drawInstructions();
    } else if (gameState === STATE_PLAYING) {
        drawGame();
    } else if (gameState === STATE_COMPLETE) {
        drawComplete();
    }
}

// ==================== MENU SYSTEM ====================

function createMenuButtons() {
    menuButtons = [];
    const buttonsPerRow = 3;
    const buttonWidth = 160;
    const buttonHeight = 100;
    const startX = 50;
    const startY = 120;
    const spacing = 20;
    
    for (let i = 0; i < PUZZLES.length; i++) {
        const col = i % buttonsPerRow;
        const row = Math.floor(i / buttonsPerRow);
        const x = startX + col * (buttonWidth + spacing);
        const y = startY + row * (buttonHeight + spacing);
        
        menuButtons.push({
            x: x,
            y: y,
            width: buttonWidth,
            height: buttonHeight,
            label: `Level ${i + 1}`,
            subtitle: PUZZLES[i].title || '',
            puzzleIndex: i,
            completed: isLevelCompleted(i + 1)
        });
    }
}

function drawMenu() {
    background(240);
    
    // Title
    fill(50);
    textSize(32);
    textStyle(BOLD);
    text('Dots and Boxes Puzzles', width / 2, 50);
    
    // Draw puzzle buttons
    for (let btn of menuButtons) {
        drawMenuButton(btn);
    }
    
    // Instructions button
    drawButton(width / 2 - 80, height - 60, 160, 40, 'Instructions', () => {
        gameState = STATE_INSTRUCTIONS;
    });
}

function drawMenuButton(btn) {
    // Check hover
    const isHover = mouseX >= btn.x && mouseX <= btn.x + btn.width &&
                    mouseY >= btn.y && mouseY <= btn.y + btn.height;
    
    // Draw button background
    if (isHover) {
        fill(100, 150, 255);
    } else {
        fill(255);
    }
    stroke(50);
    strokeWeight(2);
    rect(btn.x, btn.y, btn.width, btn.height, 10);
    
    // Draw label
    fill(50);
    noStroke();
    textSize(20);
    textStyle(BOLD);
    text(btn.label, btn.x + btn.width / 2, btn.y + 25);
    
    // Draw subtitle
    textSize(12);
    textStyle(NORMAL);
    text(btn.subtitle, btn.x + btn.width / 2, btn.y + 50);
    
    // Draw completion indicator
    if (btn.completed) {
        fill(50, 200, 50);
        textSize(16);
        text('✓ Completed', btn.x + btn.width / 2, btn.y + 75);
    }
}

function drawInstructions() {
    background(240);
    
    fill(50);
    textSize(28);
    textStyle(BOLD);
    text('How to Play', width / 2, 50);
    
    textSize(16);
    textStyle(NORMAL);
    textAlign(LEFT, CENTER);
    
    const instructions = [
        '1. Click on edges between dots to claim them.',
        '',
        '2. Complete a square to score a point and get another turn.',
        '',
        '3. Each puzzle has a unique goal or constraint.',
        '',
        '4. Some puzzles have pre-drawn edges or locked edges.',
        '',
        '5. Check the puzzle description for specific objectives.',
        '',
        '6. Use strategy to maximize your score!'
    ];
    
    let y = 120;
    for (let line of instructions) {
        text(line, 80, y);
        y += 30;
    }
    
    textAlign(CENTER, CENTER);
    drawButton(width / 2 - 80, height - 80, 160, 40, 'Back to Menu', () => {
        gameState = STATE_MENU;
    });
}

// ==================== GAME INITIALIZATION ====================

function initGame(puzzleIndex) {
    currentPuzzle = PUZZLES[puzzleIndex];
    gameState = STATE_PLAYING;
    
    // Reset game state
    gridSize = { cols: currentPuzzle.gridSize.cols, rows: currentPuzzle.gridSize.rows };
    cellSize = calculateCellSize();
    calculateGridOffset();
    
    currentPlayer = 1;
    playerScores = [0, 0, 0]; // 0=unused, 1=player, 2=AI
    moveCount = 0;
    startTime = millis();
    timeLimit = currentPuzzle.timeLimit || 0;
    
    // Initialize data structures
    initDots();
    initEdges();
    initSquares();
    
    // Apply pre-drawn edges
    if (currentPuzzle.preDrawnEdges) {
        for (let preEdge of currentPuzzle.preDrawnEdges) {
            const edge = findEdge(preEdge.p1, preEdge.p2);
            if (edge) {
                edge.owner = preEdge.owner || -1; // -1 = pre-drawn (neutral)
            }
        }
    }
    
    // Check for any initially completed squares
    checkAllSquares();
}

function calculateCellSize() {
    const maxCols = Math.max(gridSize.cols, gridSize.rows);
    const availableSpace = 480; // Leave space for UI
    return Math.floor(availableSpace / maxCols);
}

function calculateGridOffset() {
    const gridWidth = (gridSize.cols - 1) * cellSize;
    const gridHeight = (gridSize.rows - 1) * cellSize;
    gridOffset.x = (width - gridWidth) / 2;
    gridOffset.y = 80 + (420 - gridHeight) / 2;
}

function initDots() {
    dots = [];
    for (let row = 0; row < gridSize.rows; row++) {
        let dotRow = [];
        for (let col = 0; col < gridSize.cols; col++) {
            dotRow.push({
                x: gridOffset.x + col * cellSize,
                y: gridOffset.y + row * cellSize
            });
        }
        dots.push(dotRow);
    }
}

function initEdges() {
    edges = [];
    
    // Horizontal edges
    for (let row = 0; row < gridSize.rows; row++) {
        for (let col = 0; col < gridSize.cols - 1; col++) {
            edges.push({
                p1: { row, col },
                p2: { row, col: col + 1 },
                owner: 0, // 0 = unclaimed, 1 = player1, 2 = player2/AI, -1 = pre-drawn
                horizontal: true
            });
        }
    }
    
    // Vertical edges
    for (let row = 0; row < gridSize.rows - 1; row++) {
        for (let col = 0; col < gridSize.cols; col++) {
            edges.push({
                p1: { row, col },
                p2: { row: row + 1, col },
                owner: 0,
                horizontal: false
            });
        }
    }
}

function initSquares() {
    squares = [];
    for (let row = 0; row < gridSize.rows - 1; row++) {
        for (let col = 0; col < gridSize.cols - 1; col++) {
            squares.push({
                row,
                col,
                owner: 0, // 0 = unclaimed, 1 = player1, 2 = player2/AI
                edges: [
                    { p1: { row, col }, p2: { row, col: col + 1 } }, // top
                    { p1: { row: row + 1, col }, p2: { row: row + 1, col: col + 1 } }, // bottom
                    { p1: { row, col }, p2: { row: row + 1, col } }, // left
                    { p1: { row, col: col + 1 }, p2: { row: row + 1, col: col + 1 } } // right
                ]
            });
        }
    }
}

// ==================== GAME RENDERING ====================

function drawGame() {
    background(240);
    
    // Draw puzzle info
    drawPuzzleInfo();
    
    // Draw grid
    drawDots();
    drawEdges();
    drawSquares();
    
    // Draw UI buttons
    drawGameButtons();
    
    // Check for AI turn
    if (currentPlayer === 2 && currentPuzzle.aiEnabled) {
        setTimeout(makeAIMove, 500);
    }
}

function drawPuzzleInfo() {
    fill(50);
    textSize(18);
    textStyle(BOLD);
    text(currentPuzzle.title, width / 2, 25);
    
    textSize(14);
    textStyle(NORMAL);
    text(currentPuzzle.description, width / 2, 45);
    
    // Score display
    textSize(14);
    let scoreText = `Player Score: ${playerScores[1]}`;
    if (currentPuzzle.aiEnabled) {
        scoreText += `  |  AI Score: ${playerScores[2]}`;
    }
    text(scoreText, width / 2, 65);
    
    // Constraints display
    if (currentPuzzle.moveLimit) {
        text(`Moves: ${moveCount}/${currentPuzzle.moveLimit}`, 100, height - 20);
    }
    if (timeLimit > 0) {
        const elapsed = Math.floor((millis() - startTime) / 1000);
        const remaining = Math.max(0, timeLimit - elapsed);
        text(`Time: ${remaining}s`, width - 100, height - 20);
        
        if (remaining === 0) {
            checkGameComplete();
        }
    }
}

function drawDots() {
    fill(50);
    noStroke();
    for (let row of dots) {
        for (let dot of row) {
            circle(dot.x, dot.y, dotRadius * 2);
        }
    }
}

function drawEdges() {
    strokeCap(ROUND);
    for (let edge of edges) {
        if (edge.owner !== 0) {
            const p1Pos = dots[edge.p1.row][edge.p1.col];
            const p2Pos = dots[edge.p2.row][edge.p2.col];
            
            if (edge.owner === 1) {
                stroke(220, 50, 50); // Red for player 1
            } else if (edge.owner === 2) {
                stroke(50, 100, 220); // Blue for player 2/AI
            } else if (edge.owner === -1) {
                stroke(150, 150, 150); // Gray for pre-drawn
            }
            
            strokeWeight(edgeWidth);
            line(p1Pos.x, p1Pos.y, p2Pos.x, p2Pos.y);
        }
    }
    
    // Draw hover preview
    const hoveredEdge = getHoveredEdge();
    if (hoveredEdge && hoveredEdge.owner === 0) {
        const p1Pos = dots[hoveredEdge.p1.row][hoveredEdge.p1.col];
        const p2Pos = dots[hoveredEdge.p2.row][hoveredEdge.p2.col];
        stroke(100, 200, 100, 150);
        strokeWeight(edgeWidth);
        line(p1Pos.x, p1Pos.y, p2Pos.x, p2Pos.y);
    }
}

function drawSquares() {
    for (let square of squares) {
        if (square.owner !== 0) {
            const x = gridOffset.x + square.col * cellSize;
            const y = gridOffset.y + square.row * cellSize;
            
            if (square.owner === 1) {
                fill(220, 50, 50, 100); // Semi-transparent red
            } else if (square.owner === 2) {
                fill(50, 100, 220, 100); // Semi-transparent blue
            }
            
            noStroke();
            rect(x, y, cellSize, cellSize);
        }
    }
}

function drawGameButtons() {
    drawButton(20, height - 50, 100, 35, 'Menu', () => {
        gameState = STATE_MENU;
    });
    
    drawButton(130, height - 50, 100, 35, 'Restart', () => {
        initGame(PUZZLES.indexOf(currentPuzzle));
    });
}

// ==================== GAME LOGIC ====================

function mousePressed() {
    if (gameState === STATE_MENU) {
        handleMenuClick();
    } else if (gameState === STATE_INSTRUCTIONS) {
        handleInstructionsClick();
    } else if (gameState === STATE_PLAYING) {
        handleGameClick();
    } else if (gameState === STATE_COMPLETE) {
        handleCompleteClick();
    }
}

function handleMenuClick() {
    // Check puzzle buttons
    for (let btn of menuButtons) {
        if (mouseX >= btn.x && mouseX <= btn.x + btn.width &&
            mouseY >= btn.y && mouseY <= btn.y + btn.height) {
            initGame(btn.puzzleIndex);
            return;
        }
    }
    
    // Check instructions button
    if (isButtonClicked(width / 2 - 80, height - 60, 160, 40)) {
        gameState = STATE_INSTRUCTIONS;
    }
}

function handleInstructionsClick() {
    if (isButtonClicked(width / 2 - 80, height - 80, 160, 40)) {
        gameState = STATE_MENU;
    }
}

function handleGameClick() {
    // Check UI buttons first
    if (isButtonClicked(20, height - 50, 100, 35)) {
        gameState = STATE_MENU;
        return;
    }
    if (isButtonClicked(130, height - 50, 100, 35)) {
        initGame(PUZZLES.indexOf(currentPuzzle));
        return;
    }
    
    // Only allow player moves on their turn
    if (currentPlayer !== 1) return;
    
    // Try to claim an edge
    const edge = getHoveredEdge();
    if (edge && edge.owner === 0) {
        claimEdge(edge, currentPlayer);
    }
}

function claimEdge(edge, player) {
    edge.owner = player;
    moveCount++;
    
    // Check if any squares were completed
    const completedSquares = checkAllSquares();
    
    // Update scores
    if (completedSquares > 0) {
        playerScores[player] += completedSquares;
        // Player gets another turn if they completed a square
    } else {
        // Switch turns
        if (currentPuzzle.aiEnabled) {
            currentPlayer = currentPlayer === 1 ? 2 : 1;
        }
    }
    
    // Check if puzzle is complete
    checkGameComplete();
}

function checkAllSquares() {
    let completedCount = 0;
    
    for (let square of squares) {
        if (square.owner === 0) {
            // Check if all four edges are claimed
            const allEdgesClaimed = square.edges.every(edgeData => {
                const edge = findEdge(edgeData.p1, edgeData.p2);
                return edge && edge.owner !== 0;
            });
            
            if (allEdgesClaimed) {
                square.owner = currentPlayer;
                completedCount++;
            }
        }
    }
    
    return completedCount;
}

function findEdge(p1, p2) {
    return edges.find(e => 
        (e.p1.row === p1.row && e.p1.col === p1.col && 
         e.p2.row === p2.row && e.p2.col === p2.col) ||
        (e.p1.row === p2.row && e.p1.col === p2.col && 
         e.p2.row === p1.row && e.p2.col === p1.col)
    );
}

function getHoveredEdge() {
    let closestEdge = null;
    let minDist = 20; // Threshold for edge selection
    
    for (let edge of edges) {
        const p1Pos = dots[edge.p1.row][edge.p1.col];
        const p2Pos = dots[edge.p2.row][edge.p2.col];
        
        const dist = distanceToSegment(mouseX, mouseY, p1Pos.x, p1Pos.y, p2Pos.x, p2Pos.y);
        
        if (dist < minDist) {
            minDist = dist;
            closestEdge = edge;
        }
    }
    
    return closestEdge;
}

function distanceToSegment(px, py, x1, y1, x2, y2) {
    const A = px - x1;
    const B = py - y1;
    const C = x2 - x1;
    const D = y2 - y1;
    
    const dot = A * C + B * D;
    const lenSq = C * C + D * D;
    let param = -1;
    
    if (lenSq !== 0) param = dot / lenSq;
    
    let xx, yy;
    
    if (param < 0) {
        xx = x1;
        yy = y1;
    } else if (param > 1) {
        xx = x2;
        yy = y2;
    } else {
        xx = x1 + param * C;
        yy = y1 + param * D;
    }
    
    const dx = px - xx;
    const dy = py - yy;
    return Math.sqrt(dx * dx + dy * dy);
}

function makeAIMove() {
    if (currentPlayer !== 2 || gameState !== STATE_PLAYING) return;
    
    // Simple AI: find unclaimed edges
    const availableEdges = edges.filter(e => e.owner === 0);
    if (availableEdges.length > 0) {
        const randomEdge = random(availableEdges);
        claimEdge(randomEdge, 2);
    }
}

function checkGameComplete() {
    let isComplete = false;
    let success = false;
    let message = '';
    
    // Check move limit
    if (currentPuzzle.moveLimit && moveCount >= currentPuzzle.moveLimit) {
        isComplete = true;
    }
    
    // Check time limit
    if (timeLimit > 0) {
        const elapsed = Math.floor((millis() - startTime) / 1000);
        if (elapsed >= timeLimit) {
            isComplete = true;
        }
    }
    
    // Check if all edges are claimed
    const allEdgesClaimed = edges.every(e => e.owner !== 0);
    if (allEdgesClaimed) {
        isComplete = true;
    }
    
    // Check puzzle-specific goal
    if (isComplete || allEdgesClaimed) {
        if (currentPuzzle.checkGoal) {
            success = currentPuzzle.checkGoal(playerScores, squares, moveCount, edges);
        } else {
            // Default: player 1 must have higher score
            success = playerScores[1] >= (currentPuzzle.targetScore || 1);
        }
        
        if (success) {
            message = currentPuzzle.successMessage || 'Puzzle Complete!';
            markLevelCompleted(PUZZLES.indexOf(currentPuzzle) + 1);
        } else {
            message = currentPuzzle.failureMessage || 'Try Again!';
        }
        
        gameState = STATE_COMPLETE;
        currentPuzzle.resultMessage = message;
        currentPuzzle.finalScore = playerScores[1];
        currentPuzzle.success = success;
    }
}

// ==================== COMPLETION SCREEN ====================

function drawComplete() {
    background(240);
    
    // Result message
    if (currentPuzzle.success) {
        fill(50, 200, 50);
    } else {
        fill(220, 50, 50);
    }
    textSize(32);
    textStyle(BOLD);
    text(currentPuzzle.resultMessage, width / 2, 150);
    
    // Stats
    fill(50);
    textSize(18);
    textStyle(NORMAL);
    text(`Your Score: ${currentPuzzle.finalScore}`, width / 2, 220);
    text(`Moves Used: ${moveCount}`, width / 2, 250);
    
    if (currentPuzzle.targetScore) {
        text(`Target Score: ${currentPuzzle.targetScore}`, width / 2, 280);
    }
    
    // Buttons
    drawButton(width / 2 - 170, height - 100, 150, 50, 'Menu', () => {
        gameState = STATE_MENU;
    });
    
    drawButton(width / 2 + 20, height - 100, 150, 50, 'Retry', () => {
        initGame(PUZZLES.indexOf(currentPuzzle));
    });
}

function handleCompleteClick() {
    if (isButtonClicked(width / 2 - 170, height - 100, 150, 50)) {
        gameState = STATE_MENU;
    } else if (isButtonClicked(width / 2 + 20, height - 100, 150, 50)) {
        initGame(PUZZLES.indexOf(currentPuzzle));
    }
}

// ==================== UTILITY FUNCTIONS ====================

function drawButton(x, y, w, h, label, callback) {
    const isHover = mouseX >= x && mouseX <= x + w &&
                    mouseY >= y && mouseY <= y + h;
    
    if (isHover) {
        fill(100, 150, 255);
    } else {
        fill(255);
    }
    stroke(50);
    strokeWeight(2);
    rect(x, y, w, h, 8);
    
    fill(50);
    noStroke();
    textSize(16);
    textStyle(NORMAL);
    text(label, x + w / 2, y + h / 2);
}

function isButtonClicked(x, y, w, h) {
    return mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
}

// Local storage for completion status
function markLevelCompleted(levelNumber) {
    localStorage.setItem(`level${levelNumber}_completed`, 'true');
    // Update menu button
    const btn = menuButtons.find(b => b.puzzleIndex === levelNumber - 1);
    if (btn) btn.completed = true;
}

function isLevelCompleted(levelNumber) {
    return localStorage.getItem(`level${levelNumber}_completed`) === 'true';
}
