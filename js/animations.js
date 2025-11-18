// Confetti effect
function setupConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiParticles = [];
    const colors = ['#ff66b2', '#ff99cc', '#ffcce6', '#d9b3ff', '#ffd700'];
    
    function createConfetti() {
        for (let i = 0; i < 150; i++) {
            confettiParticles.push({
                x: Math.random() * canvas.width,
                y: -20,
                size: Math.random() * 10 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                speed: Math.random() * 3 + 2,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 10 - 5
            });
        }
    }
    
    function drawConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < confettiParticles.length; i++) {
            const p = confettiParticles[i];
            
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            
            ctx.restore();
            
            p.y += p.speed;
            p.x += Math.sin(p.y * 0.05) * 2;
            p.rotation += p.rotationSpeed;
            
            // Remove particles that are out of screen
            if (p.y > canvas.height) {
                confettiParticles.splice(i, 1);
                i--;
            }
        }
        
        requestAnimationFrame(drawConfetti);
    }
    
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
    
    // Start animation
    drawConfetti();
    
    // Export trigger function
    window.triggerConfetti = createConfetti;
}

// Initialize confetti when DOM is loaded
document.addEventListener('DOMContentLoaded', setupConfetti);