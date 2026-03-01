 const audio = document.getElementById('cleanerAudio');
        const btn = document.getElementById('playPauseBtn');

        btn.addEventListener('click', () => {
            if (audio.paused) {
                // play() returns a promise, good to catch errors if file is missing
                audio.play().catch(e => console.error("Error playing audio: ", e));
                btn.textContent = 'PAUSE';
                btn.classList.add('playing');
            } else {
                audio.pause();
                btn.textContent = 'PLAY';
                btn.classList.remove('playing');
            }
        });