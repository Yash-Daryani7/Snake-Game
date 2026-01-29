/**
 * ========================================
 * SNAKE GAME - NEON EDITION
 * ========================================
 * A modern implementation of the classic Snake game
 * Features: Progressive difficulty, particle effects, audio feedback
 * Technologies: Vanilla JavaScript, HTML5 Canvas, LocalStorage API
 * Author: [Your Name]
 * Batch: 2029
 * ========================================
 */

// ========================================
// DOM ELEMENT REFERENCES
// ========================================
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game UI Elements
const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('highScore');
const lengthEl = document.getElementById('length');

// Control Buttons
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const muteBtn = document.getElementById('muteBtn');

// Game Over Modal Elements
const gameOverEl = document.getElementById('gameOver');
const finalScoreEl = document.getElementById('finalScore');
const finalLengthEl = document.getElementById('finalLength');
const restartBtn = document.getElementById('restartBtn');

// Particle Container for Visual Effects
const particlesContainer = document.getElementById('particles-container');

// ========================================
// GAME CONFIGURATION CONSTANTS
// ========================================
const gridSize = 20; // Size of each grid cell in pixels
const tileCount = canvas.width / gridSize; // Number of tiles (30x30 grid)

// ========================================
// GAME STATE VARIABLES
// ========================================
let snake = []; // Array of snake body segments {x, y}
let food = { x: 0, y: 0 }; // Food position on grid
let dx = 0; // Horizontal velocity (-1, 0, or 1)
let dy = 0; // Vertical velocity (-1, 0, or 1)
let score = 0; // Current game score
let highScore = 0; // Best score achieved
let gameLoop = null; // Interval reference for game updates
let gameRunning = false; // Is game currently active
let gamePaused = false; // Is game paused
let baseSpeed = 150; // Starting game speed (ms)
let currentSpeed = baseSpeed; // Current game speed (decreases as difficulty increases)
let animationFrame = 0; // Frame counter for animations
let isMuted = false; // Audio mute state
let audioAvailable = true; // Track if audio loaded successfully

// ========================================
// BROWSER COMPATIBILITY CHECKS
// ========================================

/**
 * Check if Canvas API is supported
 * Critical for game rendering
 */
function checkCanvasSupport() {
    if (!canvas || !canvas.getContext) {
        alert('❌ Your browser does not support HTML5 Canvas.\n\nPlease use a modern browser like:\n• Google Chrome\n• Mozilla Firefox\n• Microsoft Edge\n• Safari');
        return false;
    }
    return true;
}

/**
 * Check if LocalStorage is available
 * Used for persisting high score
 */
function checkLocalStorage() {
    try {
        const testKey = '__localStorage_test__';
        localStorage.setItem(testKey, 'test');
        localStorage.removeItem(testKey);
        return true;
    } catch (e) {
        console.warn('LocalStorage not available. High scores will not persist.');
        return false;
    }
}

// ========================================
// AUDIO INITIALIZATION WITH ERROR HANDLING
// ========================================

/**
 * Initialize audio files with proper error handling
 * Gracefully degrades if audio files are missing
 */
const backgroundMusic = new Audio('background.mp3');
backgroundMusic.loop = true;
backgroundMusic.volume = 0.3;

const eatSound = new Audio('eat.mp3');
eatSound.volume = 0.5;

const gameOverSound = new Audio('gameover.mp3');
gameOverSound.volume = 0.5;

// Handle audio loading errors gracefully
backgroundMusic.addEventListener('error', function() {
    console.warn('⚠️ Background music file not found. Game will continue without music.');
    handleAudioError();
});

eatSound.addEventListener('error', function() {
    console.warn('⚠️ Eat sound file not found. Game will continue without sound effects.');
    handleAudioError();
});

gameOverSound.addEventListener('error', function() {
    console.warn('⚠️ Game over sound file not found. Game will continue without sound effects.');
    handleAudioError();
});

/**
 * Handle audio file loading errors
 * Disables audio controls and notifies user
 */
function handleAudioError() {
    audioAvailable = false;
    isMuted = true;
    muteBtn.textContent = '🔇 Audio Unavailable';
    muteBtn.disabled = true;
    muteBtn.style.opacity = '0.5';
}

// ========================================
// GAME INITIALIZATION
// ========================================

/**
 * Initialize/Reset game to starting state
 * Called on first load and when restarting
 */
function init() {
    // Create initial snake with 3 segments
    snake = [
        { x: 10, y: 10 }, // Head
        { x: 9, y: 10 },  // Body segment 1
        { x: 8, y: 10 }   // Body segment 2
    ];
    
    // Set initial movement direction (moving right)
    dx = 1;
    dy = 0;
    
    // Reset game metrics
    score = 0;
    currentSpeed = baseSpeed;
    animationFrame = 0;
    
    // Update UI displays
    scoreEl.textContent = score;
    lengthEl.textContent = snake.length;
    
    // Load high score from LocalStorage if available
    if (checkLocalStorage()) {
        highScore = parseInt(localStorage.getItem('snakeHighScore')) || 0;
    }
    highScoreEl.textContent = highScore;
    
    // Spawn first food item
    spawnFood();
    
    // Hide game over modal
    gameOverEl.style.display = 'none';
}

// ========================================
// FOOD SPAWNING LOGIC
// ========================================

/**
 * Spawn food at random position on grid
 * Ensures food doesn't spawn on snake body
 */
function spawnFood() {
    // Generate random grid position
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
    
    // Check if food spawned on snake body
    for (let segment of snake) {
        if (segment.x === food.x && segment.y === food.y) {
            // Recursively respawn if collision detected
            spawnFood();
            return;
        }
    }
}

// ========================================
// RENDERING FUNCTIONS
// ========================================

/**
 * Draw grid background for visual reference
 * Uses subtle lines to show game boundaries
 */
function drawGrid() {
    ctx.strokeStyle = 'rgba(79, 172, 254, 0.08)';
    ctx.lineWidth = 1;
    
    // Draw vertical lines
    for (let i = 0; i <= tileCount; i++) {
        ctx.beginPath();
        ctx.moveTo(i * gridSize, 0);
        ctx.lineTo(i * gridSize, canvas.height);
        ctx.stroke();
    }
    
    // Draw horizontal lines
    for (let i = 0; i <= tileCount; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * gridSize);
        ctx.lineTo(canvas.width, i * gridSize);
        ctx.stroke();
    }
}

/**
 * Draw snake with gradient coloring
 * Head is brightest, body fades toward tail
 */
function drawSnake() {
    snake.forEach((segment, index) => {
        // Head has special gradient
        if (index === 0) {
            const gradient = ctx.createLinearGradient(
                segment.x * gridSize,
                segment.y * gridSize,
                segment.x * gridSize + gridSize,
                segment.y * gridSize + gridSize
            );
            gradient.addColorStop(0, '#00f2fe');
            gradient.addColorStop(1, '#4facfe');
            ctx.fillStyle = gradient;
        } else {
            // Body segments fade based on distance from head
            const alpha = 0.9 - (index / snake.length) * 0.3;
            ctx.fillStyle = `rgba(79, 172, 254, ${alpha})`;
        }

        // Draw rounded rectangle for each segment
        ctx.beginPath();
        ctx.roundRect(
            segment.x * gridSize + 1,
            segment.y * gridSize + 1,
            gridSize - 2,
            gridSize - 2,
            4
        );
        ctx.fill();

        // Add border for better visibility
        ctx.strokeStyle = 'rgba(0, 242, 254, 0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw eyes on snake head
        if (index === 0) {
            ctx.fillStyle = 'white';
            
            // Left eye
            ctx.beginPath();
            ctx.arc(
                segment.x * gridSize + 7,
                segment.y * gridSize + 7,
                2.5,
                0,
                Math.PI * 2
            );
            ctx.fill();
            
            // Right eye
            ctx.beginPath();
            ctx.arc(
                segment.x * gridSize + 13,
                segment.y * gridSize + 7,
                2.5,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }
    });
}

/**
 * Draw food with pulsing animation effect
 * Uses sine wave for smooth pulsing
 */
function drawFood() {
    animationFrame++;
    // Calculate pulse factor (0.7 to 1.0)
    const pulse = Math.sin(animationFrame / 10) * 0.15 + 0.85;
    
    // Create radial gradient for food
    const gradient = ctx.createRadialGradient(
        food.x * gridSize + gridSize / 2,
        food.y * gridSize + gridSize / 2,
        0,
        food.x * gridSize + gridSize / 2,
        food.y * gridSize + gridSize / 2,
        gridSize / 2
    );
    
    gradient.addColorStop(0, '#ff6b6b');
    gradient.addColorStop(0.5, '#f5576c');
    gradient.addColorStop(1, '#f093fb');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(
        food.x * gridSize + gridSize / 2,
        food.y * gridSize + gridSize / 2,
        (gridSize / 2 - 2) * pulse,
        0,
        Math.PI * 2
    );
    ctx.fill();
    
    // Add border
    ctx.strokeStyle = 'rgba(255, 107, 107, 0.8)';
    ctx.lineWidth = 2;
    ctx.stroke();
}

/**
 * Main rendering function
 * Clears canvas and draws all game elements
 */
function drawGame() {
    // Clear canvas with semi-transparent background (trail effect)
    ctx.fillStyle = 'rgba(15, 12, 41, 0.95)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw all game elements in order
    drawGrid();
    drawFood();
    drawSnake();
}

// ========================================
// PARTICLE EFFECTS SYSTEM
// ========================================

/**
 * Create particle explosion effect when food is eaten
 * Dynamically creates DOM elements for particles
 * @param {number} x - X position in pixels
 * @param {number} y - Y position in pixels
 */
function createParticles(x, y) {
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        // Create particle element
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.width = `${Math.random() * 8 + 4}px`;
        particle.style.height = particle.style.width;
        
        // Random color (pink to purple range)
        const hue = Math.random() * 60 + 300;
        particle.style.background = `hsl(${hue}, 100%, 60%)`;
        
        // Random direction and velocity
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 50 + 30;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        // Set CSS custom properties for animation
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);
        particle.style.animation = 'particleFloat 0.8s ease-out forwards';
        
        // Add to DOM
        particlesContainer.appendChild(particle);
        
        // Remove after animation completes
        setTimeout(() => particle.remove(), 800);
    }
}

// ========================================
// AUDIO CONTROL
// ========================================

/**
 * Play sound effect with error handling
 * Only plays if audio is available and not muted
 * @param {Audio} sound - Audio object to play
 */
function playSound(sound) {
    if (!isMuted && audioAvailable) {
        sound.currentTime = 0;
        sound.play().catch(e => {
            console.warn('Audio playback failed:', e.message);
        });
    }
}

// ========================================
// GAME SPEED MANAGEMENT
// ========================================

/**
 * Calculate and update game speed based on snake length
 * Speed increases every 3 food items eaten
 * Implements progressive difficulty
 */
function updateSpeed() {
    // Calculate speed increase (10ms faster per 3 segments)
    const speedIncrease = Math.floor((snake.length - 3) / 3) * 10;
    // Minimum speed cap at 50ms to keep game playable
    currentSpeed = Math.max(50, baseSpeed - speedIncrease);
    
    // Restart game loop with new speed
    if (gameRunning && !gamePaused) {
        clearInterval(gameLoop);
        gameLoop = setInterval(update, currentSpeed);
    }
}

// ========================================
// GAME LOGIC - MAIN UPDATE LOOP
// ========================================

/**
 * Main game update function
 * Called every game tick (interval based on currentSpeed)
 * Handles movement, collision detection, and scoring
 */
function update() {
    // Don't update if game is not running or paused
    if (!gameRunning || gamePaused) return;

    // Calculate new head position based on velocity
    const head = { 
        x: snake[0].x + dx, 
        y: snake[0].y + dy 
    };

    // COLLISION DETECTION: Check wall collision
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        endGame();
        return;
    }

    // COLLISION DETECTION: Check self collision
    for (let segment of snake) {
        if (head.x === segment.x && head.y === segment.y) {
            endGame();
            return;
        }
    }

    // Add new head to snake
    snake.unshift(head);

    // Check if snake ate food
    if (head.x === food.x && head.y === food.y) {
        // Increase score
        score += 10;
        
        // Update UI
        scoreEl.textContent = score;
        lengthEl.textContent = snake.length;
        
        // Play eat sound
        playSound(eatSound);
        
        // Create particle effect at food location
        const rect = canvas.getBoundingClientRect();
        createParticles(
            rect.left + food.x * gridSize + gridSize / 2,
            rect.top + food.y * gridSize + gridSize / 2
        );
        
        // Spawn new food
        spawnFood();
        
        // Increase game speed
        updateSpeed();
        
        // Update high score if current score is higher
        if (score > highScore) {
            highScore = score;
            highScoreEl.textContent = highScore;
            
            // Save to LocalStorage if available
            if (checkLocalStorage()) {
                localStorage.setItem('snakeHighScore', highScore);
            }
        }
    } else {
        // Remove tail if no food was eaten
        snake.pop();
    }

    // Redraw game
    drawGame();
}

// ========================================
// GAME STATE CONTROL FUNCTIONS
// ========================================

/**
 * End game and show game over screen
 * Stops all game loops and music
 */
function endGame() {
    gameRunning = false;
    clearInterval(gameLoop);
    
    // Play game over sound
    playSound(gameOverSound);
    
    // Stop background music
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
    
    // Update final score display
    finalScoreEl.textContent = score;
    finalLengthEl.textContent = snake.length;
    
    // Show game over modal
    gameOverEl.style.display = 'block';
    
    // Reset button states
    startBtn.textContent = 'Start Game';
    pauseBtn.disabled = true;
}

/**
 * Start or stop game based on current state
 * Handles resume from pause as well
 */
function startGame() {
    // If game is running, stop it
    if (gameRunning && !gamePaused) {
        gameRunning = false;
        gamePaused = false;
        clearInterval(gameLoop);
        backgroundMusic.pause();
        backgroundMusic.currentTime = 0;
        startBtn.textContent = 'Start Game';
        pauseBtn.disabled = true;
        return;
    }

    // If game is paused, resume it
    if (gamePaused) {
        gamePaused = false;
        pauseBtn.textContent = 'Pause';
        if (!isMuted && audioAvailable) {
            backgroundMusic.play().catch(e => console.warn('Music play failed:', e));
        }
        return;
    }

    // Start new game
    init();
    gameRunning = true;
    gamePaused = false;
    startBtn.textContent = 'Stop';
    pauseBtn.textContent = 'Pause';
    pauseBtn.disabled = false;
    
    // Start background music
    if (!isMuted && audioAvailable) {
        backgroundMusic.play().catch(e => console.warn('Music play failed:', e));
    }
    
    // Start game loop
    gameLoop = setInterval(update, currentSpeed);
}

/**
 * Toggle pause state
 * Pauses/resumes game and music
 */
function togglePause() {
    if (!gameRunning) return;
    
    gamePaused = !gamePaused;
    pauseBtn.textContent = gamePaused ? 'Resume' : 'Pause';
    
    if (gamePaused) {
        backgroundMusic.pause();
    } else {
        if (!isMuted && audioAvailable) {
            backgroundMusic.play().catch(e => console.warn('Music play failed:', e));
        }
    }
}

/**
 * Reset game to initial state without starting
 * Useful for starting fresh setup
 */
function resetGame() {
    gameRunning = false;
    gamePaused = false;
    clearInterval(gameLoop);
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
    startBtn.textContent = 'Start Game';
    pauseBtn.textContent = 'Pause';
    pauseBtn.disabled = true;
    init();
    drawGame();
}

/**
 * Toggle audio mute state
 * Controls all game sounds
 */
function toggleMute() {
    if (!audioAvailable) return;
    
    isMuted = !isMuted;
    muteBtn.textContent = isMuted ? '🔇 Sound OFF' : '🔊 Sound ON';
    
    if (isMuted) {
        backgroundMusic.pause();
    } else if (gameRunning && !gamePaused) {
        backgroundMusic.play().catch(e => console.warn('Music play failed:', e));
    }
}

// ========================================
// INPUT HANDLING
// ========================================

/**
 * Handle keyboard input for game controls
 * Arrow keys for movement, Spacebar for pause
 * Prevents default browser behavior for arrow keys
 * @param {KeyboardEvent} e - Keyboard event object
 */
function handleKeyPress(e) {
    // Spacebar to pause/resume
    if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        if (gameRunning) {
            togglePause();
        }
        return;
    }

    // Don't process movement keys if game not running or paused
    if (!gameRunning || gamePaused) return;

    // Movement controls with collision prevention
    // Snake cannot reverse into itself
    switch(e.key) {
        case 'ArrowUp':
            if (dy === 0) { // Only if not moving vertically
                dx = 0; 
                dy = -1; 
            }
            e.preventDefault();
            break;
        case 'ArrowDown':
            if (dy === 0) {
                dx = 0; 
                dy = 1; 
            }
            e.preventDefault();
            break;
        case 'ArrowLeft':
            if (dx === 0) { // Only if not moving horizontally
                dx = -1; 
                dy = 0; 
            }
            e.preventDefault();
            break;
        case 'ArrowRight':
            if (dx === 0) {
                dx = 1; 
                dy = 0; 
            }
            e.preventDefault();
            break;
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', togglePause);
resetBtn.addEventListener('click', resetGame);
muteBtn.addEventListener('click', toggleMute);
restartBtn.addEventListener('click', () => {
    gameOverEl.style.display = 'none';
    startGame();
});
document.addEventListener('keydown', handleKeyPress);

// ========================================
// INITIALIZATION ON PAGE LOAD
// ========================================

// Check browser compatibility before starting
if (checkCanvasSupport()) {
    init();
    drawGame();
} else {
    // Disable all controls if canvas not supported
    startBtn.disabled = true;
    pauseBtn.disabled = true;
    resetBtn.disabled = true;
}

/**
 * ========================================
 * END OF SNAKE GAME CODE
 * ========================================
 * 
 * This implementation demonstrates:
 * ✅ DOM Manipulation (Canvas API, Dynamic Elements)
 * ✅ Event Handling (Keyboard, Mouse, Audio Events)
 * ✅ State Management (Game State, Score Tracking)
 * ✅ Browser APIs (LocalStorage, Audio, Canvas)
 * ✅ Error Handling (Audio fallback, Browser checks)
 * ✅ Progressive Enhancement (Graceful degradation)
 * ========================================
 */