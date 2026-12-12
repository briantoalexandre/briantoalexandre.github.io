class GifPopup {
    constructor(gif, snd, popupId="mod", canvasId="can") {
        this.popup = document.getElementById(popupId);
        this.canvas = document.getElementById(canvasId);
        //this.ctx = this.canvas.getContext("2d");
        this.gif = gif;
        this.snd = new Audio(snd);
        this.snd.preload = "auto";
        this.snd.load();

        this.animator = null;
        this.loading = false;
        this.isPlaying = false;
    }

    open() {
        this.popup.style.display = "flex";

        if (this.animator) {
            this.play();
        } else if (!this.loading) {
            this.load();
        }
    }

    close() {
        this.popup.style.display = "none";
        this.pause();
    }

    sound_start() {
        this.snd.currentTime = 0;
        this.snd.play();
    }
    sound_end() {
        this.snd.pause();
        this.snd.currentTime = 0;
    }

    load() {
        this.loading = true;
        
        gifler(this.gif).get(anim => {
            this.animator = anim;
            this.loading = false;
            this.play();
        });
        
    }
    
    play() {
        if (!this.animator || this.isPlaying) return;

        this.isPlaying = true;
        this.sound_start()
        this.animator.animateInCanvas(this.canvas);
        let check = 0
        
        this.endCheck = setInterval(() => {
            if (this.animator._frameIndex === this.animator._frames.length - 1 && check === 0) {
                check +=1
            }
            if (check == 2){
                check = 0
                clearInterval(this.endCheck);
                this.sound_end()
                this.close();
            }
            if (check == 1){ check++}
        
        }, 40);
    }

    pause() {
        if (!this.animator || !this.isPlaying) return;

        this.animator.stop();
        this.isPlaying = false;
    }

    restart() {
        if (!this.animator) return;

        this.pause();

        this.animator.reset();
        this.play();
    }
    
}