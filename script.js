// Global Variables
let currentScene = 0;
let currentMessage = 0;
let musicPlaying = false;
let typingTimeout;

// Scene Management
const scenes = ['openingScene', 'landingScene', 'messageScene', 'galleryScene', 'interactiveScene', 'finalScene'];

// Messages for Message Scene
const messages = [
    {
        text: "Hari ini tuh hari yang <span class='highlight'>spesial banget</span>... soalnya orang paling gemes di dunia lagi ulang tahun 🫶",
        delay: 50
    },
    {
        text: "Jujur ya, aku kadang masih suka heran gimana caranya aku bisa kenal kamu... dan sekarang kamu jadi <span class='highlight'>pacar aku yang paling aku sayang banget</span> di hidup aku 😌",
        delay: 45
    },
    {
        text: "Kadang kamu nyebelin, kadang random, kadang bikin aku mikir... tapi semua itu malah bikin aku makin <span class='highlight'>sayang</span> sama kamu 😤❤️",
        delay: 40
    },
    {
        text: "Di umur kamu yang sekarang, aku cuma mau kamu <span class='highlight'>bahagia terus</span>, semua yang kamu mau tercapai... dan semoga aku masih jadi <span class='highlight'>orang yang kamu pilih</span> buat nemenin kamu ya 🤍",
        delay: 45
    }
];


// Memory Gallery Data
const memories = [
    {
        image: "images/foto1.jpeg",
        caption: "Our first cafe date"
    },
    {
        image: "images/foto2.jpeg", 
        caption: "Your first pic that made Mike fell in love"
    },
    {
        image: "images/foto3.jpeg",
        caption: "Our first photobooth"
    },
    {
        image: "images/foto4.jpeg",
        caption: "Your innocent and cute pose"
    },
    {
        image: "images/foto5.jpeg",
        caption: "Hiiiii im Safira :3"
    },
    {
        image: "images/foto6.jpeg",
        caption: "Cutie smileee"
    },
    {
        image: "images/foto7.jpeg",
        caption: "Just being us"
    },
    {
        image: "images/foto8.jpeg",
        caption: "Sylvanian Holic"
    },
    
];

// Interactive Notes
const heartNotes = [
    "Aku bangga sama kamu",
    "Terima kasih ya", 
    "Kamu berharga banget buat aku",
    "Senyum kamu bikin hariku",
    "Kamu adalah kekuatan aku",
    "Bersamamu adalah rumah"
];

// Heart Emojis for Click Effects
const heartEmojis = ['❤️', '💖', '💘', '💝', '💞'];

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', function() {
    initializeOpeningScene();
    initializeHeartInteraction();
    initializeGallery();
    initializeInteractiveScene();
    initializeFinalScene();
    startBackgroundMusic();
    
    // Auto-advance opening scene
    setTimeout(() => {
        nextScene();
    }, 8000);
});

// Opening Scene Initialization
function initializeOpeningScene() {
    createParticles();
    
    // Animate text with delays
    const fadeTexts = document.querySelectorAll('.fade-text');
    fadeTexts.forEach(text => {
        const delay = parseInt(text.dataset.delay);
        setTimeout(() => {
            text.style.animationDelay = '0s';
        }, delay);
    });
}

// Create Particle Effects
function createParticles() {
    const container = document.getElementById('particleContainer');
    const particleCount = 100;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        container.appendChild(particle);
    }
}

// Scene Navigation
function nextScene() {
    if (currentScene < scenes.length - 1) {
        const currentSceneElement = document.getElementById(scenes[currentScene]);
        const nextSceneElement = document.getElementById(scenes[currentScene + 1]);
        
        currentSceneElement.classList.remove('active');
        nextSceneElement.classList.add('active');
        
        currentScene++;
        
        // Scene-specific initialization
        if (scenes[currentScene] === 'messageScene') {
            setTimeout(() => startTypingEffect(), 1000);
        } else if (scenes[currentScene] === 'finalScene') {
            setTimeout(() => startFinalAnimations(), 500);
        }
    }
}

function previousScene() {
    if (currentScene > 0) {
        const currentSceneElement = document.getElementById(scenes[currentScene]);
        const prevSceneElement = document.getElementById(scenes[currentScene - 1]);
        
        currentSceneElement.classList.remove('active');
        prevSceneElement.classList.add('active');
        
        currentScene--;
    }
}

// Floating Hearts for Landing Scene
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        container.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }, 2000);
}

// Start floating hearts when landing scene is active
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target.id === 'landingScene' && mutation.target.classList.contains('active')) {
            createFloatingHearts();
        }
    });
});

observer.observe(document.getElementById('landingScene'), { attributes: true });

// Heart Click Interaction
function initializeHeartInteraction() {
    document.addEventListener('click', function(e) {
        // Don't create hearts on button clicks
        if (e.target.tagName === 'BUTTON') return;
        
        createClickHearts(e.clientX, e.clientY);
    });
}

function createClickHearts(x, y) {
    const heartCount = Math.floor(Math.random() * 4) + 3; // 3-6 hearts
    
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'click-heart';
            heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            
            // Random position around click point
            const offsetX = (Math.random() - 0.5) * 50;
            const offsetY = (Math.random() - 0.5) * 50;
            
            heart.style.left = (x + offsetX) + 'px';
            heart.style.top = (y + offsetY) + 'px';
            heart.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
            heart.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            document.body.appendChild(heart);
            
            // Remove heart after animation
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }, i * 100);
    }
}

// Typing Effect for Message Scene
function startTypingEffect() {
    const typingElement = document.getElementById('typingText');
    const message = messages[currentMessage];
    
    typingElement.innerHTML = '';
    clearTimeout(typingTimeout);

    let i = 0;

    function typeWriter() {
        if (i < message.text.length) {

            // Kalau ketemu tag HTML
            if (message.text[i] === "<") {
                let tag = "";
                
                while (message.text[i] !== ">" && i < message.text.length) {
                    tag += message.text[i];
                    i++;
                }
                tag += ">"; // tutup tag
                i++;

                typingElement.innerHTML += tag;
            } else {
                typingElement.innerHTML += message.text[i];
                i++;
            }

            // Delay natural (lebih realistis)
            let delay = message.delay + Math.random() * 20;

            // Pause lebih lama di titik & koma
            if (message.text[i - 1] === '.' || message.text[i - 1] === ',') {
                delay += 200;
            }

            typingTimeout = setTimeout(typeWriter, delay);
        }
    }

    typeWriter();
}


function nextMessage() {
    if (currentMessage < messages.length - 1) {
        currentMessage++;
        startTypingEffect();
    } else {
        // Move to next scene after last message
        setTimeout(() => nextScene(), 2000);
    }
}

function previousMessage() {
    if (currentMessage > 0) {
        currentMessage--;
        startTypingEffect();
    }
}

// Gallery Initialization
function initializeGallery() {
    const gallery = document.getElementById('polaroidGallery');
    
    memories.forEach((memory, index) => {
        const polaroid = document.createElement('div');
        polaroid.className = 'polaroid';
        polaroid.style.transform = `rotate(${(Math.random() - 0.5) * 10}deg)`;
        
        polaroid.innerHTML = `
            <img src="${memory.image}" alt="${memory.caption}" onclick="openModal('${memory.image}', '${memory.caption}')">
            <div class="polaroid-caption">${memory.caption}</div>
        `;
        
        gallery.appendChild(polaroid);
    });
}

// Modal Functions
function openModal(imageSrc, caption) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    
    modal.style.display = 'block';
    modalImg.src = imageSrc;
    modalCaption.innerHTML = caption;
}

function closeModal() {
    document.getElementById('imageModal').style.display = 'none';
}

// Interactive Scene Initialization
function initializeInteractiveScene() {
    const container = document.getElementById('heartNotes');
    
    heartNotes.forEach((note, index) => {
        const noteElement = document.createElement('div');
        noteElement.className = 'heart-note';
        noteElement.innerHTML = `
            <div class="heart-note-text">${note}</div>
        `;
        
        noteElement.addEventListener('click', function() {
            this.classList.add('revealed');
            createClickHearts(
                this.getBoundingClientRect().left + this.offsetWidth / 2,
                this.getBoundingClientRect().top + this.offsetHeight / 2
            );
        });
        
        container.appendChild(noteElement);
    });
}

// Final Scene Animations
function initializeFinalScene() {
    // Will be triggered when scene becomes active
}

function startFinalAnimations() {
    // Animate final text with delays
    const finalTexts = document.querySelectorAll('.final-text');
    finalTexts.forEach(text => {
        const delay = parseInt(text.dataset.delay);
        setTimeout(() => {
            text.style.animationDelay = '0s';
        }, delay);
    });
    
    // Start confetti and heart explosions
    setTimeout(() => {
        createConfetti();
        createHeartExplosion();
    }, 8000);
}

function createConfetti() {
    const container = document.getElementById('finalParticles');
    const colors = ['#ff6b6b', '#764ba2', '#ffd700', '#fff'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            container.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 100);
    }
}

function createHeartExplosion() {
    const container = document.getElementById('finalParticles');
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-explosion';
        heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        const angle = (Math.PI * 2 * i) / 20;
        const velocity = 200 + Math.random() * 100;
        
        heart.style.setProperty('--x', Math.cos(angle) * velocity + 'px');
        heart.style.setProperty('--y', Math.sin(angle) * velocity + 'px');
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
}

// Music System
function startBackgroundMusic() {
    const audio = document.getElementById('bgMusic');
    
    // Try to autoplay (may be blocked by browser)
    audio.volume = 0.3;
    audio.play().then(() => {
        musicPlaying = true;
        updateMusicButton();
    }).catch(error => {
        console.log('Autoplay blocked, user needs to start music manually');
    });
}

function toggleMusic() {
    const audio = document.getElementById('bgMusic');
    
    if (musicPlaying) {
        audio.pause();
        musicPlaying = false;
    } else {
        audio.play();
        musicPlaying = true;
    }
    
    updateMusicButton();
}

function updateMusicButton() {
    const button = document.getElementById('musicToggle');
    button.textContent = musicPlaying ? '🔇' : '🎵';
}

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'ArrowRight':
            if (currentScene === 2) { // Message scene
                nextMessage();
            } else {
                nextScene();
            }
            break;
        case 'ArrowLeft':
            if (currentScene === 2) { // Message scene
                previousMessage();
            } else {
                previousScene();
            }
            break;
        case ' ':
            e.preventDefault();
            toggleMusic();
            break;
        case 'Escape':
            closeModal();
            break;
    }
});

// Touch/Swipe Support for iPad
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next
            if (currentScene === 2) {
                nextMessage();
            } else {
                nextScene();
            }
        } else {
            // Swipe right - previous
            if (currentScene === 2) {
                previousMessage();
            } else {
                previousScene();
            }
        }
    }
}

// Window Resize Handler
window.addEventListener('resize', function() {
    // Adjust any dynamic elements if needed
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('imageModal');
    if (e.target === modal) {
        closeModal();
    }
});

// Prevent context menu on long press (for better mobile experience)
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    return false;
});

document.addEventListener('click', function startMusicOnce() {
    const audio = document.getElementById('bgMusic');

    if (!musicPlaying) {
        audio.volume = 0.3;
        audio.play();
        musicPlaying = true;
        updateMusicButton();
    }

    // jalan sekali aja
    document.removeEventListener('click', startMusicOnce);
});
