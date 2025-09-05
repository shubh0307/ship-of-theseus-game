// Ship of Theseus Game Logic

class ShipOfTheseusGame {
    constructor() {
        this.shipParts = [];
        this.replacementParts = [];
        this.partNames = [
            'Hull', 'Mast', 'Sail', 'Anchor', 'Wheel',
            'Deck', 'Cabin', 'Rudder', 'Bow', 'Stern'
        ];
        this.originalCount = 10;
        this.replacedCount = 0;
        this.gameTime = 0;
        this.gameLoopInterval = null;
        this.quotesInterval = null;
        
        // Philosophical quotes for rotation
        this.philosophicalQuotes = [
            "If the ship of Theseus has all its parts replaced, is it still the same ship?",
            "Identity is not about the physical parts, but about continuity of purpose.",
            "Are we the sum of our parts, or something greater?",
            "When does change become transformation?",
            "The ship that leaves port may not be the same that arrives.",
            "Is identity maintained through time, or recreated each moment?",
            "What makes you 'you' when everything about you can change?"
        ];
        
        // Cache DOM elements
        this.domElements = {
            ship: null,
            partsInventory: null,
            originalCount: null,
            replacedCount: null,
            identityStatus: null,
            currentVerdict: null,
            philosophyPanel: null
        };
        
        this.init();
        this.setupEventListeners();
        this.startGameLoop();
        this.startQuotesRotation();
    }
    
    init() {
        this.cacheDOMElements();
        this.createShipParts();
        this.createReplacementParts();
        this.updateDisplay();
    }
    
    cacheDOMElements() {
        this.domElements.ship = document.getElementById('ship');
        this.domElements.partsInventory = document.getElementById('parts-inventory');
        this.domElements.originalCount = document.getElementById('original-count');
        this.domElements.replacedCount = document.getElementById('replaced-count');
        this.domElements.identityStatus = document.getElementById('identity-status');
        this.domElements.currentVerdict = document.getElementById('current-verdict');
        this.domElements.philosophyPanel = document.querySelector('.philosophy-panel p');
        
        // Error handling for missing elements
        if (!this.domElements.ship || !this.domElements.partsInventory) {
            throw new Error('Required DOM elements not found. Make sure the HTML structure is correct.');
        }
    }
    
    createShipParts() {
        this.domElements.ship.innerHTML = '';
        this.shipParts = [];
        
        this.partNames.forEach((name, index) => {
            const part = {
                id: index,
                name: name,
                isOriginal: true,
                wearLevel: 0,
                maxWear: Math.random() * 50 + 30, // Random wear threshold
                element: null
            };
            
            const partElement = document.createElement('div');
            partElement.className = 'ship-part';
            partElement.innerHTML = `<span class="part-label">${name}</span>`;
            partElement.onclick = () => this.replacePart(index);
            
            part.element = partElement;
            this.domElements.ship.appendChild(partElement);
            this.shipParts.push(part);
        });
    }
    
    createReplacementParts() {
        this.domElements.partsInventory.innerHTML = '';
        this.replacementParts = [];
        
        this.partNames.forEach((name, index) => {
            const replacementPart = {
                id: index,
                name: name,
                used: false,
                element: null
            };
            
            const partElement = document.createElement('div');
            partElement.className = 'replacement-part';
            partElement.innerHTML = `<span class="part-label">New ${name}</span>`;
            partElement.onclick = () => this.replacePart(index);
            
            replacementPart.element = partElement;
            this.domElements.partsInventory.appendChild(partElement);
            this.replacementParts.push(replacementPart);
        });
    }
    
    replacePart(partIndex) {
        const part = this.shipParts[partIndex];
        const replacement = this.replacementParts[partIndex];
        
        if (replacement.used) {
            alert(`No replacement ${part.name} available!`);
            return;
        }
        
        // Replace the part
        if (part.isOriginal) {
            this.originalCount--;
            this.replacedCount++;
        }
        // Note: Don't increment replacedCount for already replaced parts
        
        part.isOriginal = false;
        part.wearLevel = 0;
        part.maxWear = Math.random() * 50 + 50; // New parts last longer
        part.element.className = 'ship-part replaced';
        
        // Mark replacement part as used
        replacement.used = true;
        replacement.element.className = 'replacement-part used';
        
        this.updateDisplay();
        this.checkPhilosophicalStatus();
    }
    
    // Removed redundant useReplacementPart method - calling replacePart directly
    
    updateWear() {
        this.shipParts.forEach(part => {
            part.wearLevel += Math.random() * 2;
            
            if (part.wearLevel > part.maxWear * 0.9) {
                part.element.className = part.isOriginal ? 'ship-part very-worn' : 'ship-part replaced very-worn';
            } else if (part.wearLevel > part.maxWear * 0.6) {
                part.element.className = part.isOriginal ? 'ship-part worn' : 'ship-part replaced worn';
            } else {
                part.element.className = part.isOriginal ? 'ship-part' : 'ship-part replaced';
            }
        });
    }
    
    autoReplaceWornParts() {
        let replacedAny = false;
        this.shipParts.forEach((part, index) => {
            if (part.wearLevel > part.maxWear * 0.8 && !this.replacementParts[index].used) {
                this.replacePart(index);
                replacedAny = true;
            }
        });
        
        if (replacedAny) {
            setTimeout(() => {
                alert("Worn parts have been automatically replaced!");
            }, 100);
        }
    }
    
    updateDisplay() {
        if (this.domElements.originalCount) {
            this.domElements.originalCount.textContent = this.originalCount;
        }
        if (this.domElements.replacedCount) {
            this.domElements.replacedCount.textContent = this.replacedCount;
        }
        
        let status = 'Original';
        if (this.originalCount === 0) {
            status = 'Completely New';
        } else if (this.replacedCount > this.originalCount) {
            status = 'Mostly New';
        } else if (this.replacedCount > 0) {
            status = 'Partially New';
        }
        
        if (this.domElements.identityStatus) {
            this.domElements.identityStatus.textContent = status;
        }
    }
    
    checkPhilosophicalStatus() {
        if (!this.domElements.currentVerdict) return;
        
        const verdictElement = this.domElements.currentVerdict;
        const percentage = (this.replacedCount / this.partNames.length) * 100;
        
        if (percentage === 0) {
            verdictElement.textContent = 'Yes';
            verdictElement.className = '';
        } else if (percentage < 30) {
            verdictElement.textContent = 'Probably';
            verdictElement.className = '';
        } else if (percentage < 70) {
            verdictElement.textContent = 'Maybe';
            verdictElement.className = 'maybe';
        } else if (percentage < 100) {
            verdictElement.textContent = 'Probably Not';
            verdictElement.className = 'maybe';
        } else {
            verdictElement.textContent = 'No';
            verdictElement.className = 'no';
        }
    }
    
    resetGame() {
        // Clear existing intervals to prevent memory leaks
        if (this.gameLoopInterval) {
            clearInterval(this.gameLoopInterval);
            this.gameLoopInterval = null;
        }
        if (this.quotesInterval) {
            clearInterval(this.quotesInterval);
            this.quotesInterval = null;
        }
        
        this.originalCount = 10;
        this.replacedCount = 0;
        this.gameTime = 0;
        
        this.init();
        this.startGameLoop();
        this.startQuotesRotation();
    }
    
    startGameLoop() {
        // Clear existing interval if any
        if (this.gameLoopInterval) {
            clearInterval(this.gameLoopInterval);
        }
        
        this.gameLoopInterval = setInterval(() => {
            this.gameTime++;
            this.updateWear();
        }, 2000); // Update every 2 seconds
    }
    
    startQuotesRotation() {
        // Clear existing interval if any
        if (this.quotesInterval) {
            clearInterval(this.quotesInterval);
        }
        
        this.quotesInterval = setInterval(() => {
            const randomQuote = this.philosophicalQuotes[Math.floor(Math.random() * this.philosophicalQuotes.length)];
            if (this.domElements.philosophyPanel && Math.random() < 0.3) { // 30% chance every interval
                this.domElements.philosophyPanel.textContent = randomQuote;
                setTimeout(() => {
                    if (this.domElements.philosophyPanel) {
                        this.domElements.philosophyPanel.textContent = "As you replace parts of your ship, consider: At what point does it stop being the original ship?";
                    }
                }, 5000);
            }
        }, 15000); // Every 15 seconds
    }
    
    destroy() {
        // Clean up method for proper resource management
        if (this.gameLoopInterval) {
            clearInterval(this.gameLoopInterval);
            this.gameLoopInterval = null;
        }
        if (this.quotesInterval) {
            clearInterval(this.quotesInterval);
            this.quotesInterval = null;
        }
    }
    
    setupEventListeners() {
        document.getElementById('auto-replace').addEventListener('click', () => {
            this.autoReplaceWornParts();
        });
        
        document.getElementById('reset-game').addEventListener('click', () => {
            if (confirm('Are you sure you want to reset the ship to its original state?')) {
                this.resetGame();
            }
        });
    }
}

// Game Instructions and Tutorial
class GameTutorial {
    static showInstructions() {
        const instructions = `
        🚢 Ship of Theseus - How to Play:
        
        1. Watch as your ship's parts gradually wear out (they'll change color)
        2. Click on worn parts to replace them with new ones
        3. Use the "Auto Replace" button to fix all heavily worn parts
        4. Observe how the ship's identity changes as you replace parts
        
        🤔 The Philosophical Question:
        As you replace each part, ask yourself: "Is this still the same ship?"
        This ancient paradox asks whether an object that has had all its parts 
        replaced remains the same object.
        
        The game tracks your progress and gives you its "opinion" on whether 
        the ship is still the original. What do YOU think?
        `;
        
        alert(instructions);
    }
}

// Game instance management
let gameInstance = null;

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Clean up existing instance if any
    if (gameInstance) {
        gameInstance.destroy();
    }
    
    gameInstance = new ShipOfTheseusGame();
    
    // Show instructions after a brief delay
    setTimeout(() => {
        GameTutorial.showInstructions();
    }, 1000);
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        if (!gameInstance) return; // Safety check
        
        switch(event.key) {
            case 'r':
            case 'R':
                event.preventDefault(); // Prevent default browser refresh
                gameInstance.autoReplaceWornParts();
                break;
            case 'Escape':
                event.preventDefault();
                if (confirm('Reset the game?')) {
                    gameInstance.resetGame();
                }
                break;
            case '?':
                event.preventDefault();
                GameTutorial.showInstructions();
                break;
        }
    });
});

// Philosophical quotes are now managed within the ShipOfTheseusGame class
