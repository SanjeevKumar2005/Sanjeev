// Main initialization
document.addEventListener('DOMContentLoaded', function() {
    console.log('Website loaded successfully');
    initWebsite();
});

function initWebsite() {
    console.log('Initializing website...');
    
    setupGiftBox();
    setupSectionAnimations();
    personalizeName();
    setupSparkleEffects();
    setupPhotoLoading(); // ✅ NEW: Photo loading system
    
    console.log('Website initialization complete');
}

// Gift Box functionality
function setupGiftBox() {
    console.log('Setting up gift box...');
    const giftBox = document.getElementById('giftBox');
    const wishesModal = document.getElementById('wishesModal');
    const closeModal = document.getElementById('closeModal');

    if (!giftBox || !wishesModal || !closeModal) {
        console.error('Required elements for gift box not found');
        return;
    }

    giftBox.addEventListener('click', function() {
        console.log('Gift box clicked');
        // Show wishes modal
        wishesModal.style.display = 'flex';
        
        // Create balloons
        createBalloons(20);
        
        // Trigger confetti
        if (window.triggerConfetti) {
            window.triggerConfetti();
        }
        
        // Add gift opening animation
        this.classList.add('animating');
        setTimeout(() => {
            this.classList.remove('animating');
        }, 500);
    });

    closeModal.addEventListener('click', function() {
        wishesModal.style.display = 'none';
    });

    wishesModal.addEventListener('click', function(e) {
        if (e.target === wishesModal) {
            wishesModal.style.display = 'none';
        }
    });
}

// Section Animations
function setupSectionAnimations() {
    console.log('Setting up section animations...');
    const photosSection = document.getElementById('photosSection');
    const musicSection = document.getElementById('musicSection');

    if (photosSection) {
        photosSection.addEventListener('click', function() {
            this.classList.toggle('expanded');
            this.classList.toggle('collapsed');
        });
    }

    if (musicSection) {
        musicSection.addEventListener('click', function() {
            this.classList.toggle('expanded');
            this.classList.toggle('collapsed');
        });
    }
}

// Photo Loading functionality - ✅ NEW FUNCTION
function setupPhotoLoading() {
    console.log('Setting up photo loading...');
    
    const photoFrames = document.querySelectorAll('.photo-frame');
    
    // Photo URLs - aap inhe change kar sakte hain
    const photoUrls = [
        'images/photo1.jpg',
        'images/photo2.jpg', 
        'images/photo3.jpg'
    ];
    
    photoFrames.forEach((frame, index) => {
        if (index < photoUrls.length) {
            loadPhoto(frame, photoUrls[index], index + 1);
        }
    });
}

function loadPhoto(frame, photoUrl, photoNumber) {
    const img = new Image();
    const placeholder = frame.querySelector('.photo-placeholder');
    
    // Show loading state
    placeholder.innerHTML = '⏳<br>Loading...';
    
    img.onload = function() {
        // Photo successfully loaded
        console.log('Photo loaded successfully:', photoUrl);
        frame.classList.add('has-photo');
        
        // Create and add actual image
        const actualImg = document.createElement('img');
        actualImg.src = photoUrl;
        actualImg.className = 'photo-img';
        actualImg.alt = 'Princess Memory ' + photoNumber;
        
        frame.querySelector('.photo-content').appendChild(actualImg);
        placeholder.style.display = 'none';
    };
    
    img.onerror = function() {
        // Photo failed to load - show beautiful placeholder
        console.log('Photo not found, using placeholder:', photoUrl);
        const emojis = ['✨', '🌟', '🎀', '💖', '👑'];
        placeholder.innerHTML = emojis[photoNumber - 1] + '<br>Memory ' + photoNumber;
        placeholder.style.background = 'linear-gradient(135deg, #ffcce6, #d9b3ff)';
        placeholder.style.fontSize = '1.4rem';
        placeholder.style.display = 'flex';
    };
    
    img.src = photoUrl;
}

// Create Balloons
function createBalloons(count) {
    console.log('Creating balloons...');
    const balloonEmojis = ['🎈', '🎈', '🎈', '🎈', '💖', '🌟', '🎀', '👑', '💝', '💕'];
    
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const balloon = document.createElement('div');
            balloon.className = 'balloon';
            balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
            balloon.style.left = Math.random() * 100 + 'vw';
            balloon.style.fontSize = (Math.random() * 20 + 20) + 'px';
            balloon.style.animation = 'floatUp ' + (Math.random() * 3 + 3) + 's ease-in forwards';
            
            document.body.appendChild(balloon);
            
            // Remove balloon after animation
            setTimeout(() => {
                if (balloon.parentNode) {
                    balloon.remove();
                }
            }, 6000);
        }, i * 200);
    }
}

// Personalize name
function personalizeName() {
    console.log('Personalizing name...');
    const nameElement = document.getElementById('Khushboo');
    if (nameElement) {
        const princessName = "Your Special Princess";
        nameElement.textContent = princessName;
    }
}

// Sparkle Effects
function setupSparkleEffects() {
    console.log('Setting up sparkle effects...');
    document.addEventListener('click', function(e) {
        addSparkleEffect(e.clientX, e.clientY);
    });
}

function addSparkleEffect(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = '20px';
    sparkle.style.height = '20px';
    sparkle.style.background = 'radial-gradient(circle, #ffd700, transparent)';
    sparkle.style.borderRadius = '50%';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '1000';
    sparkle.style.animation = 'sparkleFade 0.6s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.remove();
        }
    }, 600);
}