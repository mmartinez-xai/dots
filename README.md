# Dots and Boxes Puzzle Collection

A web-based puzzle game collection featuring 12 unique Dots and Boxes challenges!

## How to Play

1. **Open the game**: Simply open `index.html` in a web browser
2. **Select a puzzle**: Click on any level button from the menu
3. **Play**: Click on edges between dots to claim them
4. **Score**: Complete squares (all 4 edges claimed) to earn points
5. **Win**: Achieve each puzzle's unique goal!

## Game Mechanics

- **Click edges** between adjacent dots to claim them
- **Complete squares** by claiming all 4 edges around a 1×1 area
- **Extra turns**: Get another turn when you complete a square
- **Color coding**:
  - 🔴 Red = Your edges and squares
  - 🔵 Blue = AI/opponent edges and squares  
  - ⚪ Gray = Pre-drawn edges (neutral)

## Puzzle Levels

### Level 1: Basic Challenge
**Goal**: Score at least 5 squares  
**Grid**: 4×4  
Perfect for learning the basics!

### Level 2: AI Battle
**Goal**: Beat the AI opponent  
**Grid**: 3×3  
Your first challenge against computer opponent!

### Level 3: Pre-filled Grid
**Goal**: Complete all 9 squares  
**Grid**: 4×4 with pre-drawn edges  
Navigate the existing edges strategically!

### Level 4: Move Limit
**Goal**: Score 8 squares in 20 moves or less  
**Grid**: 5×5  
Efficiency is key!

### Level 5: Cross Pattern
**Goal**: Complete the center square + 3 adjacent  
**Grid**: 4×4  
Form a cross pattern!

### Level 6: Perfect Game
**Goal**: Claim all 9 squares  
**Grid**: 4×4  
Don't give away any squares!

### Level 7: Speed Run
**Goal**: Score 6+ squares in 30 seconds  
**Grid**: 4×4  
Race against time!

### Level 8: Big Grid
**Goal**: Score 15+ squares  
**Grid**: 6×6  
Master the large grid!

### Level 9: Tall Grid
**Goal**: Score 6+ squares  
**Grid**: 5×3 asymmetric with pre-drawn edges  
Unique shape requires different strategy!

### Level 10: Strategic Play
**Goal**: Score 7+ squares  
**Grid**: 4×4 with strategic pre-drawn edges  
Plan your moves carefully!

### Level 11: Corner Master
**Goal**: Complete all 4 corner squares  
**Grid**: 4×4  
Focus on the corners!

### Level 12: Ultimate Challenge
**Goal**: Score 8+ squares in 15 moves vs AI  
**Grid**: 4×4 with AI opponent and move limit  
The ultimate test of skill!

## Technical Details

- **Built with**: p5.js (version 1.4.2)
- **Canvas**: 600×600 pixels
- **Browser Support**: Any modern browser with JavaScript enabled
- **Local Storage**: Progress is saved automatically

## File Structure

```
/testbed/
├── index.html              # Main HTML file
├── javascript/
│   ├── game.js            # Core game engine
│   └── puzzles/
│       ├── level1.js      # Level 1 configuration
│       ├── level2.js      # Level 2 configuration
│       ├── ...
│       └── level12.js     # Level 12 configuration
└── README.md              # This file
```

## Features

✅ **12 Unique Puzzles** - Each with different goals and constraints  
✅ **Beautiful UI** - Modern, gradient background with intuitive controls  
✅ **Progress Tracking** - Completion status saved locally  
✅ **AI Opponent** - Some levels feature computer opponent  
✅ **Multiple Challenges** - Time limits, move limits, patterns, and more  
✅ **Responsive Gameplay** - Smooth edge detection and visual feedback  
✅ **Instructions** - Built-in help system  

## Tips & Strategies

1. **Think ahead**: Consider which edges will force you to give the opponent free squares
2. **Control the board**: Try to set up chains of squares you can claim in one turn
3. **Avoid the third edge**: Don't be the player who claims the 3rd edge of a square
4. **Use pre-drawn edges**: They're neutral and can help or hinder - plan accordingly
5. **Corner strategy**: Corners are often safer moves early in the game

## Development

The game is modular and easy to extend:

- **Add new puzzles**: Create a new `levelX.js` file in `javascript/puzzles/`
- **Customize mechanics**: Each puzzle defines its own grid, rules, and win conditions
- **Modify visuals**: Colors and sizes are easily adjustable in `game.js`

## Credits

Created as a comprehensive Dots and Boxes puzzle collection using p5.js.

Enjoy the puzzles! 🎮

