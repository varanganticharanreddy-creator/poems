// Fade-in animation for poems on scroll
const poems = document.querySelectorAll('.poem');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

poems.forEach(poem => observer.observe(poem));

// Music play/pause button
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');

musicBtn.addEventListener('click', () => {
    if(bgMusic.paused){
        bgMusic.play();
        musicBtn.textContent = 'Pause Music ⏸️';
    } else {
        bgMusic.pause();
        musicBtn.textContent = 'Play Music 🎵';
    }
});
