// Audio Helper Class
class AudioHelper {
  constructor() {
    this.isMuted = false;
    this.sounds = {
      // Fix: Use relative paths for Electron file:// protocol support
      // Fallback 'send' to 'message.mp3' as 'send.mp3' is missing
      send: new Audio('./sounds/message.mp3'),
      receive: new Audio('./sounds/message.mp3')
    };
    
    // Preload sounds
    Object.values(this.sounds).forEach(audio => {
      audio.load();
      audio.volume = 0.5; // Default volume
    });
  }

  setMuted(muted) {
    this.isMuted = muted;
  }

  playAudio(type) {
    if (this.isMuted) return;
    
    const audio = this.sounds[type];
    if (audio) {
      try {
        audio.currentTime = 0; // Reset for high frequency
        audio.play().catch(e => console.warn('Audio play failed:', e));
      } catch (e) {
        console.error('Error playing audio:', e);
      }
    } else {
      console.warn(`Sound type '${type}' not found`);
    }
  }
}

// Singleton instance
export const audioHelper = new AudioHelper();
