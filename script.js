let score = 0;
let cross = true;

const audio = new Audio('gamemusic.mp3');
const audiogo = new Audio('gameover.mp3');
const scoreCont = document.getElementById('scorecont');
const reloadBtn = document.getElementById('reloadBtn');
const gameContainer = document.querySelector('.gameContainer');
const dino = document.querySelector('.dino');
const obstacle = document.querySelector('.obstacle');
const gameOverText = document.querySelector('.gameOver');

// 🔊 Play audio after user interaction
function startGameAudio() {
    audio.play();
    document.removeEventListener('touchstart', startGameAudio);
    document.removeEventListener('click', startGameAudio);
}
document.addEventListener('touchstart', startGameAudio);
document.addEventListener('click', startGameAudio);

// 🕹️ KEYBOARD CONTROLS
document.onkeydown = function (e) {
    const dinoX = parseInt(getComputedStyle(dino).getPropertyValue('left'));

    if (e.key === 'ArrowUp') jump();
    if (e.key === 'ArrowRight' && dinoX < window.innerWidth - 150)
        dino.style.left = `${dinoX + 112}px`;
    if (e.key === 'ArrowLeft' && dinoX > 0)
        dino.style.left = `${dinoX - 112}px`;
};

// 📱 TOUCH CONTROLS
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});
document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleGesture();
});

function handleGesture() {
    const dinoX = parseInt(getComputedStyle(dino).getPropertyValue('left'));
    const diffX = touchEndX - touchStartX;

    if (Math.abs(diffX) < 30) {
        dino.style.left = `${dinoX + 50}px`; // tap → jump + move forward
        jump();
    } else if (diffX > 50 && dinoX < window.innerWidth - 150) {
        dino.style.left = `${dinoX + 112}px`;
    } else if (diffX < -50 && dinoX > 0) {
        dino.style.left = `${dinoX - 112}px`;
    }
}

function jump() {
    dino.classList.add('animateDino');
    setTimeout(() => {
        dino.classList.remove('animateDino');
    }, 700);
}

// 🚫 COLLISION DETECTION + GAME LOGIC
setInterval(() => {
    const dx = parseInt(getComputedStyle(dino).getPropertyValue('left'));
    const dy = parseInt(getComputedStyle(dino).getPropertyValue('top'));
    const ox = parseInt(getComputedStyle(obstacle).getPropertyValue('left'));
    const oy = parseInt(getComputedStyle(obstacle).getPropertyValue('top'));

    const offsetX = Math.abs(dx - ox);
    const offsetY = Math.abs(dy - oy);

    if (offsetX < 113 && offsetY < 52) {
        gameOverText.innerHTML = "Game Over - Reload to play again";
        obstacle.classList.remove('obstacleAni');
        audio.pause();
        audiogo.play();
        gameContainer.style.animationPlayState = "paused";
        reloadBtn.style.display = "block";
    } else if (offsetX < 145 && cross) {
        score++;
        updateScore(score);
        cross = false;

        setTimeout(() => (cross = true), 1000);

        setTimeout(() => {
            let aniDur = parseFloat(getComputedStyle(obstacle).getPropertyValue('animation-duration'));
            let newDur = Math.max(aniDur - 0.1, 1.5); // minimum duration limit
            obstacle.style.animationDuration = `${newDur}s`;
        }, 500);
    }
}, 100);

function updateScore(score) {
    scoreCont.innerHTML = "Your Score: " + score;
}
