// Music Player functionality
class MusicPlayer {
    constructor() {
        console.log('Music Player initialized');
        this.currentlyPlaying = null;
        this.setupEventListeners();
    }

    setupEventListeners() {
        console.log('Setting up music player event listeners');
        const playButtons = document.querySelectorAll('.play-button');
        
        if (playButtons.length === 0) {
            console.warn('No play buttons found');
            return;
        }
        
        playButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleSong(button);
            });
        });

        // Setup progress updates for all audio elements
        const audioElements = document.querySelectorAll('audio');
        if (audioElements.length === 0) {
            console.warn('No audio elements found');
        }
        
        audioElements.forEach(audio => {
            audio.addEventListener('timeupdate', () => {
                this.updateProgress(audio);
            });
            
            // Reset progress when song loads
            audio.addEventListener('loadedmetadata', () => {
                this.updateProgress(audio);
            });
        });
    }

    toggleSong(button) {
        const songId = button.getAttribute('data-song');
        const audio = document.getElementById(songId);
        
        if (!audio) {
            console.error('Audio element not found:', songId);
            return;
        }
        
        // If this song is already playing, pause it
        if (this.currentlyPlaying === audio) {
            this.pauseSong(audio, button);
            return;
        }
        
        // Pause any currently playing song
        if (this.currentlyPlaying) {
            const currentButton = document.querySelector( play-buttondata-song + "${this.currentlyPlaying.id}");
            if (currentButton) {
                this.pauseSong(this.currentlyPlaying, currentButton);
            }
        }
        
        // Play the selected song
        this.playSong(audio, button);
    }

    playSong(audio, button) {
        audio.play().then(() => {
            console.log('Playing audio:', audio.id);
            button.classList.add('playing');
            button.innerHTML = '❚❚';
            this.currentlyPlaying = audio;
        }).catch(error => {
            console.error('Error playing audio:', error);
            // Show user-friendly message
            alert('Music file not found. Please add music files to the music folder.');
        });
        
        // Reset button when song ends
        audio.addEventListener('ended', () => {
            this.pauseSong(audio, button);
        });
    }

    pauseSong(audio, button) {
        console.log('Pausing audio:', audio.id);
        audio.pause();
        button.classList.remove('playing');
        button.innerHTML = '▶';
        if (this.currentlyPlaying === audio) {
            this.currentlyPlaying = null;
        }
    }

    updateProgress(audio) {
        const progressFill = audio.parentElement.querySelector('.progress-fill');
        if (progressFill && audio.duration) {
            const percentage = (audio.currentTime / audio.duration) * 100;
            progressFill.style.width = percentage + '%';
        }
    }
}

// Initialize music player when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing music player');
    new MusicPlayer();
});