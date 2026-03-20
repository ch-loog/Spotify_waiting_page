class SoundEngine {
    constructor() {
        this.ctx = null;
    }

    // 初始化音訊，解鎖瀏覽器限制
    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    // 播放具備自然衰減的音調
    playTone(freq, vol, duration, delay) {
        this.init();
        const now = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sine'; // 正弦波最純淨空靈
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(vol, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.start(now);
        osc.stop(now + duration);
    }

    // 觸發多重回音效果
    triggerEcho() {
        const baseFreq = 300 + Math.random() * 200; // 柔和的中低音起頭
        const echoes = 5; // 五層回音
        
        for (let i = 0; i < echoes; i++) {
            const volume = 0.12 / (i + 1);
            const delay = i * 0.18; // 每次回音延遲約 0.18 秒
            const dur = 2.0 - (i * 0.2);
            // 每次回音頻率微降，營造空間感
            const freq = baseFreq * (1 - i * 0.01);
            
            this.playTone(freq, volume, dur, delay);
        }
    }

    playSuccess() {
        // 成功時播放溫暖的和弦回音
        [392, 493, 587].forEach((f, i) => {
            this.playTone(f, 0.1, 2.5, i * 0.1);
        });
    }
}

const sound = new SoundEngine();

document.addEventListener('DOMContentLoaded', () => {
    const visualizer = document.getElementById('visualizer');
    const glow = document.querySelector('.bg-glow');
    
    // 1. 生成音量跳動條
    for (let i = 0; i < 35; i++) {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.animationDelay = `-${Math.random() * 2}s`;
        bar.style.animationDuration = `${0.5 + Math.random() * 1}s`;
        visualizer.appendChild(bar);
    }

    // 2. 背景微光緩動追蹤
    let mX = 0, mY = 0, gX = 0, gY = 0;
    document.addEventListener('mousemove', (e) => {
        mX = e.clientX;
        mY = e.clientY;
    });

    function smoothMove() {
        gX += (mX - gX - 300) * 0.08;
        gY += (mY - gY - 300) * 0.08;
        glow.style.transform = `translate(${gX}px, ${gY}px)`;
        requestAnimationFrame(smoothMove);
    }
    smoothMove();
});

// 3. 點擊交互：音效 + 漣漪
document.addEventListener('click', (e) => {
    // 只有點擊非按鈕區域才觸發回音（避免按鈕點擊太吵）
    if (e.target.tagName !== 'BUTTON') {
        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        document.body.appendChild(ripple);
        
        sound.triggerEcho();
        
        setTimeout(() => ripple.remove(), 2000);
    }
});

function retry() {
    const btn = document.querySelector('.btn');
    btn.innerText = '正在連結音樂資料庫...';
    btn.style.opacity = '0.7';
    
    sound.playSuccess();

    setTimeout(() => {
        window.location.reload();
    }, 1500);
}