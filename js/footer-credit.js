// Footer Credit Animation Script for Artum 8 Labs LLC

document.addEventListener('DOMContentLoaded', function() {
    // Create sparkles dynamically
    function createSparkles() {
        const sparkleContainer = document.querySelector('.sparkles');
        
        // Clear existing sparkles
        if (sparkleContainer) {
            sparkleContainer.innerHTML = '';
            
            // Create 5 sparkles
            for (let i = 0; i < 5; i++) {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                
                // Random position
                const top = Math.random() * 80 + 10; // 10% to 90%
                const left = Math.random() * 80 + 10; // 10% to 90%
                
                sparkle.style.top = `${top}%`;
                sparkle.style.left = `${left}%`;
                
                // Random animation delay
                sparkle.style.animationDelay = `${Math.random() * 3}s`;
                
                // Create SVG for sparkle
                sparkle.innerHTML = `
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                        <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"/>
                    </svg>
                `;
                
                sparkleContainer.appendChild(sparkle);
            }
        }
    }
    
    // Initialize sparkles
    createSparkles();
    
    // Recreate sparkles every 10 seconds to keep animation fresh
    setInterval(createSparkles, 10000);
    
    // Add hover effect to the heart
    const heartIcon = document.querySelector('.heart-icon');
    if (heartIcon) {
        heartIcon.addEventListener('mouseenter', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'heartBeat 1.5s ease-in-out infinite';
            }, 10);
        });
    }
    
    // Add parallax effect on mouse move
    const footerCredit = document.querySelector('.footer-credit');
    if (footerCredit) {
        footerCredit.addEventListener('mousemove', function(e) {
            const rect = footerCredit.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const moveX = (x / rect.width - 0.5) * 10;
            const moveY = (y / rect.height - 0.5) * 10;
            
            const sparkles = document.querySelectorAll('.sparkle');
            sparkles.forEach((sparkle, index) => {
                const factor = (index + 1) * 0.2;
                sparkle.style.transform = `translate(${moveX * factor}px, ${moveY * factor}px)`;
            });
        });
        
        footerCredit.addEventListener('mouseleave', function() {
            const sparkles = document.querySelectorAll('.sparkle');
            sparkles.forEach(sparkle => {
                sparkle.style.transform = '';
            });
        });
    }
});