// Floating Hearts Animation
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    
    document.querySelector('.hearts-container').appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Create hearts periodically
setInterval(createHeart, 2000);

// Create initial hearts
for (let i = 0; i < 5; i++) {
    setTimeout(createHeart, i * 500);
}

// Smooth scrolling for navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Quotes Carousel
const quotes = document.querySelectorAll('.quote-card');
let currentQuote = 0;

function showNextQuote() {
    quotes[currentQuote].classList.remove('active');
    currentQuote = (currentQuote + 1) % quotes.length;
    quotes[currentQuote].classList.add('active');
}

// Auto-rotate quotes every 4 seconds
setInterval(showNextQuote, 4000);

// Confession Button
const confessionBtn = document.getElementById('confession-btn');
const confessionReveal = document.getElementById('confession-reveal');

confessionBtn.addEventListener('click', function() {
    confessionReveal.classList.remove('hidden');
    setTimeout(() => {
        confessionReveal.classList.add('show');
    }, 100);
    
    // Scroll to confession
    confessionReveal.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
    
    // Create extra hearts on confession reveal
    for (let i = 0; i < 10; i++) {
        setTimeout(createHeart, i * 200);
    }
});

// Virtual Hug Button
const hugBtn = document.getElementById('hug-btn');
hugBtn.addEventListener('click', function() {
    // Create explosion of hearts
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = '🤗';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.transform = 'translate(-50%, -50%)';
            heart.style.fontSize = '30px';
            heart.style.position = 'fixed';
            heart.style.zIndex = '9999';
            heart.style.animation = 'hugExplosion 2s ease-out forwards';
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }, i * 100);
    }
    
    // Change button text temporarily
    const originalText = hugBtn.innerHTML;
    hugBtn.innerHTML = 'Hug Sent! 🥰';
    hugBtn.style.background = '#FF69B4';
    hugBtn.style.color = 'white';
    
    setTimeout(() => {
        hugBtn.innerHTML = originalText;
        hugBtn.style.background = 'rgba(255, 255, 255, 0.9)';
        hugBtn.style.color = '#9370DB';
    }, 2000);
});

// Background Music Control
const musicBtn = document.getElementById('music-btn');
const backgroundMusic = document.getElementById('background-music');
let isMusicPlaying = false;

musicBtn.addEventListener('click', function() {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        musicBtn.innerHTML = '🎵 Play Music';
        musicBtn.style.background = 'rgba(255, 255, 255, 0.9)';
        musicBtn.style.color = '#9370DB';
    } else {
        // Note: You'll need to add an actual audio file
        backgroundMusic.play().catch(e => {
            console.log('Audio playback failed:', e);
            // Fallback: show message
            musicBtn.innerHTML = '🎵 Add Music File';
        });
        musicBtn.innerHTML = '⏸️ Pause Music';
        musicBtn.style.background = '#9370DB';
        musicBtn.style.color = 'white';
    }
    isMusicPlaying = !isMusicPlaying;
});

// More Hearts Button
const heartsBtn = document.getElementById('hearts-btn');
heartsBtn.addEventListener('click', function() {
    for (let i = 0; i < 30; i++) {
        setTimeout(createHeart, i * 100);
    }
    
    // Change button text temporarily
    const originalText = heartsBtn.innerHTML;
    heartsBtn.innerHTML = '💕 Hearts Added!';
    heartsBtn.style.background = '#FFB6C1';
    heartsBtn.style.color = 'white';
    
    setTimeout(() => {
        heartsBtn.innerHTML = originalText;
        heartsBtn.style.background = 'rgba(255, 255, 255, 0.9)';
        heartsBtn.style.color = '#9370DB';
    }, 2000);
});

// Add CSS animation for hug explosion
const style = document.createElement('style');
style.textContent = `
    @keyframes hugExplosion {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 0.8;
        }
        100% {
            transform: translate(-50%, -50%) scale(3);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    const speed = 0.5;
    
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * speed}px)`;
    }
});

// Add mouse trail effect (optional - subtle)
let mouseTrail = [];
const maxTrailLength = 5;

document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.98) { // Only create trail occasionally
        const trail = document.createElement('div');
        trail.innerHTML = '✨';
        trail.style.position = 'fixed';
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        trail.style.pointerEvents = 'none';
        trail.style.zIndex = '9998';
        trail.style.fontSize = '12px';
        trail.style.animation = 'fadeOut 1s ease-out forwards';
        
        document.body.appendChild(trail);
        
        setTimeout(() => {
            trail.remove();
        }, 1000);
    }
});

// Add fadeOut animation
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0.5);
        }
    }
`;
document.head.appendChild(fadeOutStyle);

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.8s ease-out';
    observer.observe(section);
});

// Add touch support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndY < touchStartY - 50) {
        // Swipe up - next section
        console.log('Swipe up detected');
    }
    if (touchEndY > touchStartY + 50) {
        // Swipe down - previous section
        console.log('Swipe down detected');
    }
}

// Love Question Interactive
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const loveResponse = document.getElementById('love-response');

// Messages for "Yes" button
const yesMessages = [
    "I knew it! 💕 You make me the happiest person alive!",
    "Your yes just made my day! 🌹 My heart is dancing!",
    "Yes! This is the best moment ever! 💖 I love you too!",
    "I'm the luckiest person! 🥰 Your yes means everything to me!"
];

// "No" button movement
noBtn.addEventListener('mouseenter', function() {
    moveNoButton();
});

noBtn.addEventListener('click', function(e) {
    e.preventDefault();
    moveNoButton();
});

function moveNoButton() {
    const container = document.querySelector('.love-buttons');
    const containerRect = container.getBoundingClientRect();
    
    // Random position within container
    const maxX = containerRect.width - noBtn.offsetWidth - 20;
    const maxY = containerRect.height - noBtn.offsetHeight - 20;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// "Yes" button response
yesBtn.addEventListener('click', function() {
    const randomMessage = yesMessages[Math.floor(Math.random() * yesMessages.length)];
    
    loveResponse.textContent = randomMessage;
    loveResponse.classList.remove('hidden');
    
    setTimeout(() => {
        loveResponse.classList.add('show');
    }, 100);
    
    // Hide buttons after response
    document.querySelector('.love-buttons').style.display = 'none';
    
    // Create celebration hearts
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createHeart();
        }, i * 100);
    }
});

// Console love message
console.log('%c💕 Made with love for Amrita by Deepak 💕', 'font-size: 20px; color: #FF69B4; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');
