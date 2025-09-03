const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const message = document.getElementById('message');
const heartsContainer = document.getElementById('heartsContainer');

yesBtn.addEventListener('click', () => {
  message.classList.remove('hidden');
  generateHearts();
});

function generateHearts() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = Math.random() * 100 + 'vh';
    heart.textContent = '🧡';
    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 3000);
  }
}

// Hayır butonundan kaçma efekti
noBtn.addEventListener('mouseenter', () => {
  const offsetX = Math.random() * 300 - 150;
  const offsetY = Math.random() * 300 - 150;
  noBtn.style.position = 'absolute';
  noBtn.style.left = `${noBtn.offsetLeft + offsetX}px`;
  noBtn.style.top = `${noBtn.offsetTop + offsetY}px`;
});
