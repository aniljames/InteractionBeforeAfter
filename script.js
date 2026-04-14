document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('slider');
    const sliderContainer = document.getElementById('compareSlider');

    // Function to update the CSS variable for clipping mask and handle position
    const updateSliderPos = (e) => {
        // Get the value of the slider (0 to 100)
        let val = slider.value;
        // Update the CSS variable
        sliderContainer.style.setProperty('--slider-pos', `${val}%`);
    };

    // Listen for input events on the slider so it updates continuously while dragging
    slider.addEventListener('input', updateSliderPos);
    
    // Add a satisfying little initialization animation
    setTimeout(() => {
        let currentPos = 0;
        const targetPos = 50;
        const duration = 1500; // ms
        const startTime = performance.now();

        function animate(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            
            slider.value = easeProgress * targetPos;
            updateSliderPos();

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        }
        
        requestAnimationFrame(animate);
    }, 500);
});
