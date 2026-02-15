// Message page script
let musicPlaying = true;
const music = document.getElementById('bg-music');

// Autoplay music
if (music) {
    music.muted = true;
    music.volume = 0.3;
    music.play().then(() => {
        music.muted = false;
    }).catch(() => {
        document.addEventListener('click', () => {
            music.muted = false;
            music.play().catch(() => { });
        }, { once: true });
    });
}

function toggleMusic() {
    if (musicPlaying) {
        music.pause();
        musicPlaying = false;
        document.getElementById('music-toggle').textContent = '🔇';
    } else {
        music.muted = false;
        music.play();
        musicPlaying = true;
        document.getElementById('music-toggle').textContent = '🔊';
    }
}

// Update message page content based on language
function updateMessagePageContent() {
    if (typeof t !== 'function') return;

    const msg = t('messagePage');
    if (!msg || typeof msg !== 'object') return;

    // Batch DOM updates for better performance
    requestAnimationFrame(() => {
        // Update header
        const title = document.getElementById('message-title');
        const dateStamp = document.getElementById('date-stamp');
        if (title) title.textContent = msg.title || title.textContent;
        if (dateStamp) dateStamp.textContent = msg.dateStamp || dateStamp.textContent;

        // Update main content
        const paragraphs = document.querySelectorAll('.letter-content > p');
        if (paragraphs[0]) paragraphs[0].textContent = msg.opening;
        if (paragraphs[1]) paragraphs[1].textContent = msg.paragraph1;
        if (paragraphs[2]) paragraphs[2].textContent = msg.paragraph2;
        if (paragraphs[3]) paragraphs[3].textContent = msg.paragraph3;
        if (paragraphs[4]) paragraphs[4].textContent = msg.paragraph4;
        if (paragraphs[5]) paragraphs[5].textContent = msg.paragraph5;

        // Update highlight text
        const highlightText = document.querySelector('.highlight-text');
        if (highlightText) highlightText.textContent = msg.highlightText;

        // Update wishes title
        const wishesTitle = document.querySelector('.wishes-title');
        if (wishesTitle) wishesTitle.textContent = msg.wishesTitle;

        // Update wishes content
        const wishItems = document.querySelectorAll('.wish-item');
        if (msg.wishes && wishItems.length >= msg.wishes.length) {
            msg.wishes.forEach((wish, index) => {
                if (wishItems[index]) {
                    const title = wishItems[index].querySelector('.wish-text strong');
                    const text = wishItems[index].querySelector('.wish-text p');
                    if (title) title.textContent = wish.title;
                    if (text) text.textContent = wish.text;
                }
            });
        }

        // Update closing section
        const closingParagraphs = document.querySelectorAll('.closing-section > p');
        if (closingParagraphs[0]) closingParagraphs[0].textContent = msg.closingParagraph1;
        if (closingParagraphs[1]) closingParagraphs[1].textContent = msg.finalMessage;
        if (closingParagraphs[2]) closingParagraphs[2].textContent = msg.signatureText;
        if (closingParagraphs[3]) closingParagraphs[3].textContent = msg.signature;

        // Update back button
        const backButton = document.querySelector('.back-button');
        if (backButton) backButton.textContent = msg.backButton;

        // Update message button
        const messageButton = document.querySelector('.message-button');
        if (messageButton) messageButton.textContent = t('messageButton') || messageButton.textContent;
    });
}

// Initialize on page load
window.addEventListener('load', () => {
    updateMessagePageContent();
});

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add sparkle effect on wish items hover
document.querySelectorAll('.wish-item').forEach(item => {
    item.addEventListener('mouseenter', function () {
        this.style.transition = 'all 0.3s ease';
    });
});

// Scrolling character companion
const scrollChar = document.getElementById('scroll-char');
let ticking = false;

function updateScrollCharacter() {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;

    if (scrollChar) {
        // Move character along the right side as user scrolls
        const maxTop = window.innerHeight - 120; // Character height
        const newTop = (scrollPercentage / 100) * maxTop;
        scrollChar.style.top = newTop + 'px';

        // Change character expressions based on scroll position
        const img = scrollChar.querySelector('img');
        if (img) {
            if (scrollPercentage < 20) {
                img.src = 'https://media.tenor.com/EBV7OT7ACfwAAAAj/u-u-qua-qua-u-quaa.gif'; // Happy Usagi
            } else if (scrollPercentage < 40) {
                img.src = 'https://media.tenor.com/gDJ0jnHoveAAAAAj/chiikawa-usagi.gif'; // Curious
            } else if (scrollPercentage < 60) {
                img.src = 'https://media1.tenor.com/m/uDugCXK4vI4AAAAd/chiikawa-hachiware.gif'; // Hachiware
            } else if (scrollPercentage < 80) {
                img.src = 'https://media.tenor.com/eNHbizSfVb0AAAAj/lovemode-cute.gif'; // Love
            } else {
                img.src = 'https://media.tenor.com/BKLhP_OFZ6MAAAAj/usagi-chiikawa.gif'; // Usagi & Chiikawa happy
            }
        }
    }

    ticking = false;
}

window.addEventListener('scroll', function () {
    if (!ticking) {
        window.requestAnimationFrame(updateScrollCharacter);
        ticking = true;
    }
});

// Initial position
updateScrollCharacter();

// Continuous floating hearts in background
createFloatingHearts();

function createFloatingHearts() {
    const container = document.querySelector('.message-container');
    if (!container) return;

    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = Math.random() > 0.5 ? '💕' : '💖';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.opacity = '0.3';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '0';
        heart.style.animation = `floatUp ${5 + Math.random() * 3}s linear forwards`;

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 2000);
}

// Add floating animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        to {
            bottom: 120%;
            opacity: 0;
            transform: translateX(${Math.random() * 100 - 50}px);
        }
    }
`;
document.head.appendChild(style);
