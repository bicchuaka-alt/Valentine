let currentPage = 'welcome';

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    currentPage = pageId;
}

function showGif(gifId) {
    const gif = document.getElementById(gifId);
    gif.style.display = 'block';
    setTimeout(() => gif.style.display = 'none', 3000); // Hide after 3 seconds
}

// Welcome to Q1
document.getElementById('start').addEventListener('click', () => showPage('q1'));

// Q1: MCQ
document.querySelectorAll('#q1 .option').forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.dataset.value;
        alert(`"${value}"? Aaye haye 😊`);
        showGif('gif1');
        setTimeout(() => showPage('q2'), 3500); // Wait for GIF
    });
});

// Q2: MCQ
document.querySelectorAll('#q2 .option').forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.dataset.value;
        alert(`"${value}"? Baa yeti derai maya! 💖`);
        showGif('gif2');
        setTimeout(() => showPage('q3'), 3500);
    });
});

// Q3: MCQ
document.querySelectorAll('#q3 .option').forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.dataset.value;
        alert(`"${value}" – I love you! 😘`);
        showGif('gif3');
        setTimeout(() => showPage('proposal'), 3500);
    });
});

// Proposal logic
const noButton = document.getElementById('no');
const yesButton = document.getElementById('yes');
const response = document.getElementById('response');
const heartsContainer = document.getElementById('hearts-container');

noButton.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    noButton.style.position = 'absolute';
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;
});

yesButton.addEventListener('click', () => {
    document.querySelector('.buttons').style.display = 'none';
    response.style.display = 'block';
    
    // Floating hearts
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heartsContainer.appendChild(heart);
            setTimeout(() => heart.remove(), 3000);
        }, i * 200);
    }
});