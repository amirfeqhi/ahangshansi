// script.js

// URL of the Cloudflare Worker endpoint. Replace <YOUR_WORKER_SUBDOMAIN> with your deployed worker's subdomain.
const WORKER_URL = 'https://ahangshansi.amirfeqhi.workers.dev/random-track';

const randomBtn = document.getElementById('randomBtn');
const retryBtn = document.getElementById('retryBtn');
const playerSection = document.getElementById('playerSection');
const errorSection = document.getElementById('errorSection');
const errorMessage = document.getElementById('errorMessage');
const albumArt = document.getElementById('albumArt');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');
const audioPlayer = document.getElementById('audioPlayer');

function showLoading() {
  randomBtn.disabled = true;
  randomBtn.textContent = 'در حال بارگذاری...';
}

function hideLoading() {
  randomBtn.disabled = false;
  randomBtn.textContent = 'یه آهنگ شانسی بده';
}

function showPlayer(track) {
  albumArt.src = track.albumArt || '';
  trackTitle.textContent = track.title || '';
  trackArtist.textContent = track.artist || '';
  audioPlayer.src = track.audioUrl || '';
  audioPlayer.play();
  playerSection.classList.remove('hidden');
  playerSection.classList.add('show');
  errorSection.classList.add('hidden');
}

function showError(message) {
  errorMessage.textContent = message;
  errorSection.classList.remove('hidden');
  errorSection.classList.add('show');
  playerSection.classList.add('hidden');
}

async function fetchRandomTrack() {
  showLoading();
  try {
    const response = await fetch(WORKER_URL);
    if (!response.ok) {
      throw new Error(`خطا: ${response.status}`);
    }
    const data = await response.json();
    if (data.error) {
      throw new Error(data.error);
    }
    showPlayer(data);
  } catch (err) {
    console.error(err);
    showError('متاسفانه نتوانستیم آهنگی پیدا کنیم. لطفاً دوباره تلاش کنید.');
  } finally {
    hideLoading();
  }
}

randomBtn.addEventListener('click', fetchRandomTrack);
retryBtn.addEventListener('click', fetchRandomTrack);
