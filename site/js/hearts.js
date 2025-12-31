const heartsContainer = document.querySelector('.hearts');

// Kalp oluşturma
function createHeart() {
  const heart = document.createElement('span');
  heart.innerHTML = '💖';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (Math.random() * 3 + 3) + 's';

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

// Sürekli kalp üret
setInterval(createHeart, 400);

// Buton mesajı
function showMessage() {
  document.getElementById('secretMessage').style.display = 'block';
}
