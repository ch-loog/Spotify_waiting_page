class AudioManager {
    constructor() {
        this.ctx = null;
        this.isPadStarted = false;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    // 1. 核心音效：背景環境墊音 (Ambient Pad)
    // 模擬一種溫暖、持續的低頻呼吸聲
    startAmbientPad() {
        if (this.isPadStarted) return;
        this.init();

        const mainOsc = this.ctx.createOscillator();
        const mainGain = this.ctx.createGain();
        const lfo = this.ctx.createOscillator(); // 低頻震盪器，讓音量忽大忽小
        const lfoGain = this.ctx.createGain();

        // 頻率設為 73.42Hz (D2)，這是一個非常沉穩的低音
        mainOsc.type = 'sine';
        mainOsc.frequency.setValueAtTime(73.42, this.ctx.currentTime);

        // LFO 設置：模擬呼吸感 (每 6 秒一個循環)
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.16, this.ctx.currentTime); 
        lfoGain.gain.setValueAtTime(0.015, this.ctx.currentTime); // 起伏幅度

        mainGain.gain.setValueAtTime(0, this.ctx.currentTime);
        mainGain.gain.linearRampToValueAtTime(0.04, this.ctx.currentTime + 5); // 5秒內緩緩淡入

        lfo.connect(lfoGain);
        lfoGain.connect(mainGain.gain);
        mainOsc.connect(mainGain);
        mainGain.connect(this.ctx.destination);

        mainOsc.start();
        lfo.start();
        this.isPadStarted = true;
    }

    // 2. 交互音效：空靈回音 (Echo)
    playEcho() {
        this.init();
        const baseFreq = 220 + Math.random() * 110; // 隨機音高
        const numEchoes = 5;
        
        for (let i = 0; i < numEchoes; i++) {
            const delay = i * 0.25;
            const vol = 0.08 / (i + 1);
            const freq = baseFreq * (1 - i * 0.02);
            
            this.createTone(freq, vol, 2.5, delay);
        }
    }

    createTone(freq, vol, dur, delay) {
        const now = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(vol, now + 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, now + dur);
        
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + dur);
    }
}

const audio = new AudioManager();

// 監聽點擊來啟動音效 (符合瀏覽器安全策略)
document.addEventListener('mousedown', (e) => {
    audio.startAmbientPad(); // 啟動背景音
    
    if (e.target.tagName !== 'BUTTON') {
        audio.playEcho(); // 播放點擊回音
        createRipple(e.clientX, e.clientY);
    }
});

function createRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 2500);
}

// 初始化視覺與滑鼠追蹤
document.addEventListener('DOMContentLoaded', () => {
    const viz = document.getElementById('visualizer');
    const glow = document.querySelector('.bg-glow');
    
    for (let i = 0; i < 30; i++) {
        const b = document.createElement('div');
        b.className = 'bar';
        b.style.animationDelay = `-${Math.random() * 2}s`;
        viz.appendChild(b);
    }

    let mx = 0, my = 0, gx = 0, gy = 0;
    document.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });
    
    function move() {
        gx += (mx - gx - 300) * 0.07;
        gy += (my - gy - 300) * 0.07;
        glow.style.transform = `translate(${gx}px, ${gy}px)`;
        requestAnimationFrame(move);
    }
    move();
});

function handleRetry() {
    const btn = document.querySelector('.btn');
    btn.innerText = '正在連線...';
    setTimeout(() => location.reload(), 1000);
}