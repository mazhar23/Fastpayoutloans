// StarBorder functionality for plain HTML
document.addEventListener('DOMContentLoaded', function() {
    // Initialize star borders
    const starBorderContainers = document.querySelectorAll('.star-border-container');
    
    starBorderContainers.forEach(container => {
        // Check if the border gradients already exist
        if (!container.querySelector('.border-gradient-bottom')) {
            // Create bottom border gradient
            const bottomBorder = document.createElement('div');
            bottomBorder.className = 'border-gradient-bottom';
            container.appendChild(bottomBorder);
        }
        
        if (!container.querySelector('.border-gradient-top')) {
            // Create top border gradient
            const topBorder = document.createElement('div');
            topBorder.className = 'border-gradient-top';
            container.appendChild(topBorder);
        }
    });
});