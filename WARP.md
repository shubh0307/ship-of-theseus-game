# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a web-based interactive game that explores the famous "Ship of Theseus" philosophical paradox through gameplay. The game is built with vanilla HTML, CSS, and JavaScript - no build tools or frameworks required.

## Development Commands

This is a pure web application with no build process. Development is straightforward:

### Running the Game
```powershell
# Simply open the HTML file in a browser
Start-Process "index.html"
```

Or using any local web server:
```powershell
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed)
npx serve .

# Using PHP (if installed)
php -S localhost:8000
```

### Development Workflow
- Edit files directly in `src/` directory
- Refresh browser to see changes
- No compilation or build steps required

### Testing the Game
- Open `index.html` in multiple browsers to test compatibility
- Test responsive design by resizing browser window
- Verify keyboard shortcuts work (R, Escape, ?)

## Code Architecture

### Core Structure
The game follows a class-based architecture with two main classes:

1. **`ShipOfTheseusGame`** (`src/main.js:3-209`): Main game logic
   - Manages ship parts and their wear states
   - Handles replacement mechanics and philosophical tracking
   - Contains the core game loop that updates wear over time

2. **`GameTutorial`** (`src/main.js:212-233`): Tutorial and instructions system

### Key Components

#### Ship Part System
- Each ship has 10 predefined parts: Hull, Mast, Sail, Anchor, Wheel, Deck, Cabin, Rudder, Bow, Stern
- Parts have wear levels that increase over time with randomization
- Visual states: Original (blue) → Worn (orange) → Very Worn (red) → Replaced (green)

#### Philosophical Logic
The game implements a philosophical assessment system:
- 0% replaced: "Yes" (definitely same ship)
- 1-29% replaced: "Probably" 
- 30-69% replaced: "Maybe"
- 70-99% replaced: "Probably Not"
- 100% replaced: "No" (definitely not same ship)

#### Game Loop
- Updates every 2 seconds via `setInterval`
- Increments wear on all parts using randomized values
- Updates visual states based on wear thresholds

### File Organization
```
src/
├── main.js     # All game logic, classes, and event handling
└── style.css   # Complete styling including animations and responsive design

index.html      # Game HTML structure
```

### Key Methods to Understand

#### `ShipOfTheseusGame` class:
- `createShipParts()`: Initializes ship with 10 parts
- `replacePart()`: Core mechanic for part replacement
- `updateWear()`: Handles wear progression and visual updates
- `checkPhilosophicalStatus()`: Updates the philosophical assessment
- `autoReplaceWornParts()`: Batch replacement functionality

#### Event Handling:
- Click events on ship parts and replacement parts
- Keyboard shortcuts: R (auto-replace), Escape (reset), ? (instructions)

### Styling Architecture

The CSS uses:
- Grid layout for ship parts (5-column grid, responsive to 3-column on mobile)
- CSS animations for wear states (`pulse`, `urgent-pulse`)
- Color-coded system for part conditions
- Responsive design with mobile breakpoints

### State Management

Game state is managed through instance variables:
- `shipParts[]`: Array of part objects with wear data
- `replacementParts[]`: Inventory of replacement parts
- `originalCount/replacedCount`: Philosophy tracking counters

### Philosophical Features

- Dynamic quote system that rotates philosophical questions every 15 seconds
- Real-time identity assessment based on replacement percentage
- Visual feedback system that reinforces the philosophical concepts

## Development Guidelines

### Adding New Features
- Ship parts are defined in the `partNames` array - modify this to add/remove parts
- Wear rates are randomized - adjust `maxWear` calculations to change difficulty
- Philosophical thresholds are in `checkPhilosophicalStatus()` - modify percentages to change assessment logic

### Styling Modifications
- Part colors are defined in CSS classes: `.ship-part`, `.ship-part.worn`, `.ship-part.very-worn`, `.ship-part.replaced`
- Animation timing can be adjusted in the `@keyframes` definitions
- Grid layout responds to screen size - modify breakpoints in media queries

### Game Mechanics
- Wear progression happens in `updateWear()` - adjust `Math.random() * 2` to change wear speed
- Game loop interval is 2000ms - modify for faster/slower gameplay
- Auto-replace threshold is 80% wear (`part.maxWear * 0.8`) - adjust for different trigger points

## File Patterns

- `main.js` contains all JavaScript logic in a single file
- `style.css` contains all styling including responsive design and animations
- No external dependencies or build artifacts
- HTML structure is minimal and semantic
