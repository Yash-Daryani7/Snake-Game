# 🐍 Snake Game - Neon Edition

> A modern, feature-rich implementation of the classic Snake game built with vanilla JavaScript, showcasing advanced DOM manipulation, event handling, and state management techniques.

---

## 📋 Table of Contents
- [Project Overview](#-project-overview)
- [Problem Statement](#-problem-statement)
- [Features](#-features)
- [DOM Concepts Used](#-dom-concepts-used)
- [Technologies Used](#-technologies-used)
- [How to Play](#-how-to-play)
- [Game Mechanics](#-game-mechanics)
- [Project Structure](#-project-structure)
- [Code Highlights](#-code-highlights)
- [Browser Compatibility](#-browser-compatibility) 

---

## 🎯 Project Overview

Snake Game - Neon Edition is an interactive web-based game that modernizes the classic Snake game experience. Built entirely with vanilla JavaScript, HTML5 Canvas, and CSS3, this project demonstrates proficiency in frontend web development fundamentals without relying on any frameworks or libraries.

The game features progressive difficulty, dynamic visual effects, audio feedback, and persistent score tracking, providing an engaging user experience while showcasing advanced DOM manipulation and JavaScript programming skills.

---

## 💡 Problem Statement

**Challenge**: Create a fully functional, interactive browser-based game that demonstrates mastery of core web technologies while providing an engaging user experience.

**Solution**: Developed a modern Snake game implementation that addresses several key challenges:

1. **Real-time Game State Management**: Managing complex game state including snake position, food spawning, collision detection, and score tracking
2. **Smooth Visual Rendering**: Utilizing HTML5 Canvas API for high-performance graphics rendering at variable frame rates
3. **Progressive Difficulty**: Implementing dynamic speed adjustment to create an increasingly challenging gameplay experience
4. **User Engagement**: Adding visual effects (particles), audio feedback, and responsive controls to enhance player immersion
5. **Data Persistence**: Using LocalStorage API to maintain high scores across browser sessions
6. **Error Handling**: Implementing graceful degradation for missing audio files and unsupported browsers

---

## ✨ Features

### Core Gameplay Features
- **Classic Snake Mechanics**: Navigate the snake to eat food, grow longer, and avoid collisions
- **Progressive Difficulty**: Game speed automatically increases as the snake grows (every 3 food items)
- **Collision Detection**: Accurate wall and self-collision detection with immediate game over
- **Random Food Spawning**: Food spawns at random positions, never on the snake's body

### Visual Features
- **Neon-Themed Design**: Modern gradient-based UI with glowing effects
- **Particle Effects**: Dynamic particle explosions when food is consumed
- **Pulsing Food Animation**: Smooth sine-wave based food pulsing effect
- **Responsive Canvas**: Game adapts to different screen sizes while maintaining aspect ratio
- **Clear Snake Visibility**: Gradient-colored snake with visible segments and animated eyes

### Audio Features
- **Background Music**: Looping background music during gameplay
- **Sound Effects**: 
  - Eating sound when food is consumed
  - Game over sound on collision
- **Mute Toggle**: Easy audio on/off control
- **Graceful Audio Fallback**: Game continues smoothly if audio files are unavailable

### User Interface Features
- **Real-time Score Display**: Live score, high score, and snake length tracking
- **Multiple Control Options**:
  - Arrow keys (↑ ↓ ← →) for movement
  - Spacebar for pause/resume
  - Buttons for all game controls
- **Game States**: Start, Stop, Pause, Resume, Reset functionality
- **Game Over Modal**: Attractive modal showing final statistics
- **Persistent High Score**: High score saved across browser sessions using LocalStorage

### Technical Features
- **Error Handling**: Comprehensive error handling for audio loading and browser compatibility
- **Browser Compatibility Checks**: Validates Canvas and LocalStorage support
- **Performance Optimization**: Efficient particle cleanup and canvas rendering
- **Responsive Design**: Adapts to various screen sizes (mobile-friendly CSS)

---

## 🔧 DOM Concepts Used

This project extensively demonstrates the following DOM manipulation and web API concepts:

### 1. Canvas API Manipulation
- **2D Context Rendering**: Using `getContext('2d')` for drawing operations
- **Shape Drawing**: Rectangles, circles, arcs with `fillRect()`, `arc()`, `roundRect()`
- **Gradient Creation**: Linear and radial gradients for visual effects
- **Path Operations**: `beginPath()`, `moveTo()`, `lineTo()`, `stroke()`
- **Animation**: Frame-by-frame canvas clearing and redrawing

### 2. Dynamic Element Creation & Removal
- **createElement()**: Creating particle effect elements dynamically
- **appendChild()**: Adding particles to DOM
- **remove()**: Cleaning up particles after animation
- **CSS Custom Properties**: Setting `--tx` and `--ty` for particle animations

### 3. Event Handling
- **Keyboard Events**: `keydown` event listener for arrow keys and spacebar
- **Mouse Events**: Click events on all control buttons
- **Event Delegation**: Single event listener for multiple controls
- **preventDefault()**: Preventing default browser behavior for arrow keys
- **Audio Events**: Error event listeners for audio file loading

### 4. DOM Content Manipulation
- **textContent**: Updating score, high score, length displays in real-time
- **innerHTML**: Not used (following best practices for XSS prevention)
- **style.display**: Toggling game over modal visibility
- **classList**: Managing particle CSS classes

### 5. Timer APIs
- **setInterval()**: Main game loop running at variable speeds
- **setTimeout()**: Particle cleanup after animation duration
- **clearInterval()**: Stopping game loop on pause/stop

### 6. Local Storage API
- **setItem()**: Saving high score persistently
- **getItem()**: Loading high score on game initialization
- **Error Handling**: Try-catch for LocalStorage availability check

### 7. Audio API
- **Audio Object Creation**: Creating Audio instances for sounds
- **play()**: Playing sounds with promise-based error handling
- **pause()**: Stopping background music
- **volume**: Controlling audio levels
- **loop**: Enabling background music looping
- **currentTime**: Resetting audio playback position

### 8. Browser Feature Detection
- **Canvas Support Check**: Validating `getContext()` availability
- **LocalStorage Support Check**: Testing storage with try-catch
- **Graceful Degradation**: Disabling features when unsupported

---

## 🛠 Technologies Used

### Frontend Technologies
- **HTML5**
  - Semantic HTML structure
  - Canvas element for game rendering
  - Audio elements for sound effects

- **CSS3**
  - Flexbox for responsive layouts
  - CSS Grid concepts
  - Keyframe animations (`@keyframes`)
  - CSS Custom Properties (CSS Variables)
  - Gradient backgrounds and effects
  - Transform and transition properties
  - Media queries for responsiveness
  - Backdrop filters for glassmorphism effects

- **JavaScript (ES6+)**
  - Arrow functions
  - Template literals
  - Destructuring
  - const/let declarations
  - Array methods (forEach, map, etc.)
  - Object manipulation
  - Closures and callbacks
  - Event-driven programming
  - Async/await for audio (error handling)

### Browser APIs
- **Canvas API**: 2D graphics rendering
- **LocalStorage API**: Data persistence
- **Audio API**: Sound playback
- **Timers API**: Game loop and animations
- **DOM API**: Element manipulation and events

### Development Approach
- **Vanilla JavaScript**: No frameworks or libraries
- **Progressive Enhancement**: Core functionality works, enhanced features gracefully degrade
- **Responsive Design**: Mobile-first CSS approach
- **Error Handling**: Comprehensive try-catch and fallback mechanisms

---
 
 ### File Structure
```
snake-game/
│
├── index.html          # Main HTML file
├── style.css           # All styling and animations
├── script.js           # Game logic and DOM manipulation
├── background.mp3      # Background music (optional)
├── eat.mp3            # Eating sound effect (optional)
├── gameover.mp3       # Game over sound (optional)
└── README.md          # This file
```

---

## 🎮 How to Play

### Controls
- **Arrow Keys** (↑ ↓ ← →): Control snake direction
- **Spacebar**: Pause/Resume the game
- **Start Button**: Begin a new game
- **Stop Button**: End current game
- **Pause Button**: Pause/Resume (same as Spacebar)
- **Reset Button**: Reset to initial state without starting
- **Sound Button**: Toggle audio on/off

### Game Rules
1. **Objective**: Eat the glowing pink food to grow your snake and increase your score
2. **Movement**: Snake moves continuously in the current direction
3. **Growing**: Each food item increases snake length by 1 segment
4. **Scoring**: Each food item gives +10 points
5. **Speed**: Game speed increases every 3 food items eaten
6. **Game Over Conditions**:
   - Snake hits any wall boundary
   - Snake collides with its own body

### Tips for High Scores
- Plan your path ahead to avoid trapping yourself
- Use the edges strategically but carefully
- As speed increases, make movements more deliberate
- Try to keep the snake's body in organized patterns
- Don't panic when the snake gets long - stay calm!

---

## ⚙️ Game Mechanics

### Difficulty Progression
- **Starting Speed**: 150ms per frame (moderate pace)
- **Speed Increase**: 10ms faster every 3 food items
- **Maximum Speed**: 50ms per frame (very fast)
- **Formula**: `speed = max(50, 150 - floor((length - 3) / 3) * 10)`

### Collision Detection
- **Wall Collision**: Checks if head position exceeds grid boundaries (0 to 29)
- **Self Collision**: Compares head position with all body segments
- **Food Collision**: Exact coordinate match between head and food

### Food Spawning Algorithm
1. Generate random X and Y coordinates (0-29)
2. Check if position overlaps with any snake segment
3. If overlap detected, recursively generate new position
4. Ensures food never spawns on snake body

### Score System
- **Base Points**: 10 points per food item
- **No Combo System**: Consistent scoring for simplicity
- **High Score**: Automatically saved to browser's LocalStorage
- **Persistence**: High score survives browser restarts

---

## 📁 Project Structure

### HTML Structure (`index.html`)
```
body
└── container
    ├── h1 (title)
    ├── stats (score display area)
    │   ├── stat (score)
    │   ├── stat (high score)
    │   └── stat (length)
    ├── game-wrapper
    │   ├── canvas (game rendering area)
    │   └── game-over modal
    ├── controls (button group)
    ├── instructions
    └── particles-container
```

### CSS Architecture (`style.css`)
- **Reset & Base Styles**: Universal box-sizing and defaults
- **Layout**: Flexbox-based centering and responsive containers
- **Components**: Modular styling for stats, buttons, modals
- **Animations**: Keyframe animations for particles and effects
- **Responsive Design**: Media queries for mobile devices
- **Theming**: Neon color scheme with gradients

### JavaScript Modules (`script.js`)
1. **Configuration & Setup**: Constants and initial variables
2. **Compatibility Checks**: Browser feature detection
3. **Initialization**: Game setup and reset functions
4. **Rendering**: Canvas drawing functions
5. **Game Logic**: Update loop, collision detection, scoring
6. **Input Handling**: Keyboard and button event handlers
7. **Audio Control**: Sound playback and mute functionality
8. **State Management**: Game state transitions

---

## 💻 Code Highlights

### Advanced Canvas Rendering
```javascript
// Dynamic gradient-based snake rendering
const gradient = ctx.createLinearGradient(
    segment.x * gridSize,
    segment.y * gridSize,
    segment.x * gridSize + gridSize,
    segment.y * gridSize + gridSize
);
gradient.addColorStop(0, '#00f2fe');
gradient.addColorStop(1, '#4facfe');
```

### Particle System with DOM Manipulation
```javascript
// Creates 15 particles with random trajectories
for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    // Set position and velocity
    particle.style.setProperty('--tx', `${tx}px`);
    particle.style.setProperty('--ty', `${ty}px`);
    particlesContainer.appendChild(particle);
    setTimeout(() => particle.remove(), 800);
}
```

### Error Handling & Graceful Degradation
```javascript
// Audio error handling
backgroundMusic.addEventListener('error', function() {
    console.warn('Background music file not found.');
    audioAvailable = false;
    muteBtn.disabled = true;
});
```

### LocalStorage with Validation
```javascript
// Check LocalStorage availability before use
function checkLocalStorage() {
    try {
        localStorage.setItem('test', 'test');
        localStorage.removeItem('test');
        return true;
    } catch (e) {
        return false;
    }
}
```
## 🌐 Browser Compatibility

### Tested Browsers
| Browser | Version | Status |
|---------|---------|--------|
| Google Chrome | 90+ | ✅ Fully Supported |
| Mozilla Firefox | 88+ | ✅ Fully Supported |
| Microsoft Edge | 90+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Opera | 76+ | ✅ Fully Supported |

### Required Features
- ✅ HTML5 Canvas API
- ✅ ES6+ JavaScript support
- ✅ LocalStorage API
- ✅ Audio API (optional, gracefully degrades)
- ✅ CSS3 animations and transforms

---

### Learning Outcomes
Through this project, I have demonstrated proficiency in:
- ✅ Advanced DOM manipulation techniques
- ✅ Event-driven programming patterns
- ✅ Canvas API for game graphics
- ✅ State management in client-side applications
- ✅ Browser API integration (LocalStorage, Audio)
- ✅ Error handling and graceful degradation
- ✅ Responsive web design
- ✅ Code organization and documentation
- ✅ User experience design

---

