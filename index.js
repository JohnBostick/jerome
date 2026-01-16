document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('.scattered-images img');
    images.forEach(img => {
        img.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.1) rotate(10deg)';
        });
        img.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1) rotate(5deg)';
        });
    });

    // Randomize initial positions and velocities
    const imageData = [];
    images.forEach((img, index) => {
        const top = Math.random() * 80 + 5; // 5% to 85%
        const left = Math.random() * 80 + 5; // 5% to 85%
        const rotation = (Math.random() - 0.5) * 20; // -10 to 10 degrees
        img.style.top = top + '%';
        img.style.left = left + '%';
        img.style.transform = `rotate(${rotation}deg)`;
        
        // Velocity in % per frame
        const speed = 0.1 + Math.random() * 0.2; // 0.1 to 0.3
        const angle = Math.random() * 2 * Math.PI;
        imageData.push({
            element: img,
            x: left,
            y: top,
            dx: speed * Math.cos(angle),
            dy: speed * Math.sin(angle)
        });
    });

    // Animation loop
    function animate() {
        imageData.forEach(data => {
            data.x += data.dx;
            data.y += data.dy;
            
            // Bounce off edges
            if (data.x <= 0 || data.x >= 100) {
                data.dx = -data.dx;
                data.x = Math.max(0, Math.min(100, data.x));
            }
            if (data.y <= 0 || data.y >= 100) {
                data.dy = -data.dy;
                data.y = Math.max(0, Math.min(100, data.y));
            }
            
            data.element.style.left = data.x + '%';
            data.element.style.top = data.y + '%';
        });
        requestAnimationFrame(animate);
    }
    animate();

    // Debt clock simulation
    let debt = 38739482719382; // 38.7 trillion
    const debtElement = document.getElementById('debt-clock');
    setInterval(() => {
        debt += 1;
        debtElement.textContent = 'US Debt: $' + debt.toLocaleString();
    }, 1);
    setInterval(() => {
        debt += 100;
        debtElement.textContent = 'US Debt: $' + debt.toLocaleString();
    }, 10);
setInterval(() => {
        debt += 1000;
        debtElement.textContent = 'US Debt: $' + debt.toLocaleString();
    }, 30);

    const unmuteBtn = document.getElementById('unmute-btn');
    const audio = document.getElementById('jerome-audio');
    unmuteBtn.addEventListener('click', () => {
        audio.currentTime = 60.5;
        audio.muted = false;
        audio.play();
        unmuteBtn.style.display = 'none'; // Hide button after unmute
    });
});