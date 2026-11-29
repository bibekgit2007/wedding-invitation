/* ==========================================================================
   ROYAL WEDDING MUSIC PLAYER — "MANGAL RANG" (LOOPED)
   ========================================================================== */

class RoyalMusicPlayer {
  constructor() {
    this.isPlaying = false;
    this.trackTitle = 'Mangal Rang • Ramayana';
    this.trackSub = 'A.R. Rahman, Arijit Singh & Shreya Ghoshal • Loop';

    const songPath = encodeURI(
      'scripts/Ramayana Mangal Rang (Audio)  Namit M, Nitesh T  AR Rahman, Arijit Singh,Shreya Ghoshal,Kumar V.mp3'
    );

    this.audio = new Audio(songPath);
    this.audio.loop = true;
    this.audio.preload = 'auto';
    this.audio.volume = 0.8;

    // Extra safety loop fallback in case a browser ignores .loop on ended
    this.audio.addEventListener('ended', () => {
      if (this.isPlaying) {
        this.audio.currentTime = 0;
        this.audio.play().catch(() => {});
      }
    });
  }

  play() {
    this.isPlaying = true;
    this.audio.play().catch(() => {
      this.isPlaying = false;
      this.updateUI();
    });
    this.updateUI();
  }

  pause() {
    this.isPlaying = false;
    this.audio.pause();
    this.updateUI();
  }

  toggle() {
    if (this.isPlaying) this.pause();
    else this.play();
  }

  updateUI() {
    const dock = document.getElementById('music-dock');
    const titleEl = document.getElementById('music-track-title');
    const subEl = document.getElementById('music-track-sub');
    const iconEl = document.getElementById('music-play-icon');

    if (titleEl) titleEl.textContent = this.trackTitle;
    if (subEl) subEl.textContent = this.trackSub;
    if (dock) dock.classList.toggle('is-playing', this.isPlaying);
    if (iconEl) iconEl.textContent = this.isPlaying ? '❚❚' : '▶';
  }
}

window.royalMusic = new RoyalMusicPlayer();
