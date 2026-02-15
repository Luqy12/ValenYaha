// Enhanced Chiikawa character GIFs - featuring Usagi, Chiikawa, Hachiware, and friends! 🐰🐱✨
const gifStages = [
    "https://media.tenor.com/EBV7OT7ACfwAAAAj/u-u-qua-qua-u-quaa.gif",        // 0 normal - Usagi happy
    "https://media.tenor.com/gDJ0jnHoveAAAAAj/chiikawa-usagi.gif",            // 1 confused - Usagi thinking
    "https://media1.tenor.com/m/uDugCXK4vI4AAAAd/chiikawa-hachiware.gif",     // 2 pleading - Hachiware cute
    "https://media.tenor.com/f_rkpJbH1s8AAAAj/somsom1012.gif",                // 3 sad - Chiikawa pleading
    "https://media.tenor.com/OGY9zdREsVAAAAAj/somsom1012.gif",                // 4 sadder - Chiikawa sad
    "https://media.tenor.com/BKLhP_OFZ6MAAAAj/usagi-chiikawa.gif",            // 5 devastated - Usagi concerned
    "https://media1.tenor.com/m/WGfra-Y_Ke0AAAAd/chiikawa-sad.gif",          // 6 very sad - Chiikawa crying
    "https://media.tenor.com/CivArbX7NzQAAAAj/somsom1012.gif",                // 7 heartbroken - Chiikawa devastated
    "https://media.tenor.com/mV73o1v3WpQAAAAj/hachiware-chiikawa.gif",       // 8 sadder - Hachiware sad
    "https://media.tenor.com/5_tv1HquZlcAAAAj/chiikawa.gif",                  // 9 very devastated - Chiikawa really crying
    "https://media.tenor.com/_tnTE9pa7e8AAAAj/chiikawa.gif",                  // 10 almost crying - Usagi & Chiikawa
    "https://media1.tenor.com/m/uDugCXK4vI4AAAAC/chiikawa-hachiware.gif"     // 11 crying runaway - Hachiware running away
]

// These will be populated from translations.js
let noMessages = []
let yesTeasePokes = []

// Update messages based on current language
function updateMessages() {
    if (typeof t === 'function') {
        noMessages = t('noMessages') || []
        yesTeasePokes = t('yesTeasePokes') || []
    }
}

let yesTeasedCount = 0

let noClickCount = 0
let runawayEnabled = false
let musicPlaying = true

const catGif = document.getElementById('cat-gif')
const yesBtn = document.getElementById('yes-btn')
const noBtn = document.getElementById('no-btn')
const music = document.getElementById('bg-music')

// Autoplay: audio starts muted (bypasses browser policy), unmute immediately
music.muted = true
music.volume = 0.3
music.play().then(() => {
    music.muted = false
}).catch(() => {
    // Fallback: unmute on first interaction
    document.addEventListener('click', () => {
        music.muted = false
        music.play().catch(() => { })
    }, { once: true })
})

function toggleMusic() {
    if (musicPlaying) {
        music.pause()
        musicPlaying = false
        document.getElementById('music-toggle').textContent = '🔇'
    } else {
        music.muted = false
        music.play()
        musicPlaying = true
        document.getElementById('music-toggle').textContent = '🔊'
    }
}

function handleYesClick() {
    updateMessages() // Get latest translations
    if (!runawayEnabled) {
        // Tease her to try No first
        const msg = yesTeasePokes[Math.min(yesTeasedCount, yesTeasePokes.length - 1)]
        yesTeasedCount++
        showTeaseMessage(msg)
        return
    }
    window.location.href = 'yes.html'
}

function showTeaseMessage(msg) {
    let toast = document.getElementById('tease-toast')
    toast.textContent = msg
    toast.classList.add('show')
    clearTimeout(toast._timer)
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2500)
}

function handleNoClick() {
    noClickCount++
    updateMessages() // Get latest translations

    // Cycle through guilt-trip messages
    const msgIndex = Math.min(noClickCount, noMessages.length - 1)
    noBtn.textContent = noMessages[msgIndex]

    // Grow the Yes button bigger each time
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize)
    yesBtn.style.fontSize = `${currentSize * 1.35}px`
    const padY = Math.min(18 + noClickCount * 5, 60)
    const padX = Math.min(45 + noClickCount * 10, 120)
    yesBtn.style.padding = `${padY}px ${padX}px`

    // Shrink No button to contrast
    if (noClickCount >= 2) {
        const noSize = parseFloat(window.getComputedStyle(noBtn).fontSize)
        noBtn.style.fontSize = `${Math.max(noSize * 0.85, 10)}px`
    }

    // Swap cat GIF through stages
    const gifIndex = Math.min(noClickCount, gifStages.length - 1)
    swapGif(gifStages[gifIndex])

    // Runaway starts at click 5
    if (noClickCount >= 5 && !runawayEnabled) {
        enableRunaway()
        runawayEnabled = true
    }
}

function swapGif(src) {
    catGif.style.opacity = '0'
    setTimeout(() => {
        catGif.src = src
        catGif.style.opacity = '1'
    }, 200)
}

function enableRunaway() {
    noBtn.addEventListener('mouseover', runAway)
    noBtn.addEventListener('touchstart', runAway, { passive: true })
}

function runAway() {
    const margin = 20
    const btnW = noBtn.offsetWidth
    const btnH = noBtn.offsetHeight
    const maxX = window.innerWidth - btnW - margin
    const maxY = window.innerHeight - btnH - margin

    const randomX = Math.random() * maxX + margin / 2
    const randomY = Math.random() * maxY + margin / 2

    noBtn.style.position = 'fixed'
    noBtn.style.left = `${randomX}px`
    noBtn.style.top = `${randomY}px`
    noBtn.style.zIndex = '50'
}
