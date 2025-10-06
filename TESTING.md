# Testing Guide - Dots and Boxes Puzzle Collection

## Quick Start Testing

### 1. Start the Game
Open `index.html` in any modern web browser, or use a local server:

```bash
python3 -m http.server 8080
# Then visit: http://localhost:8080
```

### 2. Menu Screen Tests

**Expected Behavior:**
- ✅ Menu displays 12 puzzle buttons in a 3-column grid
- ✅ Each button shows "Level X" and a subtitle
- ✅ Buttons highlight on hover (blue background)
- ✅ "Instructions" button is visible at bottom
- ✅ Title "Dots and Boxes Puzzles" appears at top

**Test Actions:**
1. Hover over each puzzle button - should highlight
2. Click "Instructions" - should show help screen
3. Click any level button - should load that puzzle

### 3. Instructions Screen Tests

**Expected Behavior:**
- ✅ Shows game rules and instructions
- ✅ "Back to Menu" button returns to main menu
- ✅ Instructions are clear and readable

### 4. Individual Puzzle Tests

#### Level 1: Basic Challenge
- **Grid**: 4×4 (3×3 squares)
- **Goal**: Score 5+ squares
- **Test**: 
  1. Click edges to claim them
  2. Complete squares by claiming all 4 edges
  3. Verify score updates when squares complete
  4. Complete 5 squares to win

#### Level 2: AI Battle  
- **Grid**: 3×3 (2×2 squares)
- **AI**: Enabled
- **Test**:
  1. Make a move - AI should respond after ~0.5 seconds
  2. Verify turns alternate between player and AI
  3. Complete more squares than AI to win
  4. Check red (player) vs blue (AI) coloring

#### Level 3: Pre-filled Grid
- **Grid**: 4×4 with gray pre-drawn edges
- **Test**:
  1. Verify gray edges appear at game start
  2. Cannot re-claim gray edges
  3. Complete all 9 squares to win

#### Level 4: Move Limit
- **Grid**: 5×5
- **Constraint**: 20 moves maximum
- **Test**:
  1. Move counter displays and increments
  2. Game ends when reaching 20 moves
  3. Must score 8+ squares within limit

#### Level 5: Cross Pattern
- **Grid**: 4×4
- **Goal**: Center square + 3 adjacent
- **Test**:
  1. Complete center square (position 1,1)
  2. Complete at least 3 surrounding squares
  3. Win condition checks pattern correctly

#### Level 6: Perfect Game
- **Grid**: 4×4
- **Goal**: All 9 squares
- **Test**:
  1. Must claim every square
  2. Win only when all 9 are owned
  3. Strategy: careful not to give away squares

#### Level 7: Speed Run
- **Grid**: 4×4
- **Constraint**: 30 second timer
- **Test**:
  1. Timer displays and counts down
  2. Game ends at 0 seconds
  3. Must score 6+ squares within time

#### Level 8: Big Grid
- **Grid**: 6×6 (25 squares)
- **Test**:
  1. Larger grid renders correctly
  2. Score 15+ squares to win
  3. All mechanics work on larger scale

#### Level 9: Tall Grid
- **Grid**: 5×3 asymmetric
- **Test**:
  1. Asymmetric grid renders properly
  2. Pre-drawn edges appear
  3. Score 6+ squares to win

#### Level 10: Strategic Play
- **Grid**: 4×4 with border edges pre-drawn
- **Test**:
  1. Verify border pattern of gray edges
  2. Navigate pre-drawn edges strategically
  3. Score 7+ squares

#### Level 11: Corner Master
- **Grid**: 4×4 with center square pre-drawn
- **Goal**: All 4 corner squares
- **Test**:
  1. Center pre-drawn edges visible
  2. Must complete all 4 corner squares
  3. Win condition checks corners specifically

#### Level 12: Ultimate Challenge
- **Grid**: 4×4 with AI and move limit
- **Constraints**: AI opponent + 15 moves max
- **Test**:
  1. AI responds to moves
  2. Move counter tracks properly
  3. Must score 8+ AND beat AI within 15 moves

### 5. Game Mechanics Tests

**Edge Selection:**
- ✅ Click near an edge to claim it
- ✅ Edge highlights on hover (green preview)
- ✅ Claimed edges show in red (player) or blue (AI)
- ✅ Cannot re-claim already claimed edges
- ✅ Distance threshold ~20 pixels for selection

**Square Completion:**
- ✅ Square fills with semi-transparent color when all 4 edges claimed
- ✅ Score increments by 1 per square
- ✅ Player gets another turn when completing a square
- ✅ Turn only switches when no square is completed

**UI Elements:**
- ✅ "Menu" button returns to main menu
- ✅ "Restart" button resets current puzzle
- ✅ Score display updates in real-time
- ✅ Move counter (when applicable) increments
- ✅ Timer (when applicable) counts down

**Completion Screen:**
- ✅ Success message shows in green when goal met
- ✅ Failure message shows in red when goal missed
- ✅ Final score displays
- ✅ "Menu" and "Retry" buttons work
- ✅ Level marked as completed in menu (checkmark)

### 6. Progress Persistence Tests

**LocalStorage:**
- ✅ Complete a level - should show "✓ Completed" in menu
- ✅ Refresh page - completed status persists
- ✅ Try different levels - each tracked independently

### 7. Browser Compatibility

Test in multiple browsers:
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers (responsive layout)

### 8. Performance Tests

- ✅ Menu loads instantly
- ✅ Puzzle loads without lag
- ✅ Edge hover detection is responsive
- ✅ No frame drops during gameplay
- ✅ Large grid (6×6) performs well

### 9. Edge Cases

**Test Scenarios:**
- [ ] Click between multiple edges - selects closest
- [ ] Click on dots - should not break game
- [ ] Click outside grid - no effect
- [ ] Complete multiple squares in one move - score updates correctly
- [ ] AI makes random but valid moves
- [ ] Timer reaches 0 - game ends properly
- [ ] Move limit reached - game ends properly
- [ ] All edges claimed - game detects completion

### 10. Visual Quality

**Check:**
- ✅ Clean, modern gradient background
- ✅ Readable text (good contrast)
- ✅ Smooth button hover effects
- ✅ Clear color distinction (red/blue/gray)
- ✅ Proper spacing and alignment
- ✅ No visual glitches or overlap

## Known Limitations

1. **AI Strategy**: Current AI makes random moves (intentionally simple)
2. **Mobile**: Optimized for desktop, mobile works but may need zoom
3. **Offline**: Requires local files or server (cannot run from file:// in some browsers due to CORS)

## Success Criteria

The game is working correctly when:
- ✅ All 12 levels load and are playable
- ✅ All goals can be achieved
- ✅ UI is responsive and intuitive
- ✅ No JavaScript errors in console
- ✅ Progress saves and persists
- ✅ Visual quality is high
- ✅ Game is fun and challenging!

## Reporting Issues

If you find bugs:
1. Note the level number
2. Describe the expected vs actual behavior
3. Check browser console for errors
4. Note browser and version

Enjoy testing! 🎮

