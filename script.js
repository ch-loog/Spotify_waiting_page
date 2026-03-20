// 音效系統 (Web Audio API)
class SoundEffect {
    constructor() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    // 播放簡單的音調
    playTone(frequency = 440, duration = 0.1, type = 'sine', volume = 0.3) {
        try {
            const now = this.audioContext.currentTime;
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();

            osc.connect(gain);
            gain.connect(this.audioContext.destination);

            osc.frequency.value = frequency;
            osc.type = type;
            
            gain.gain.setValueAtTime(volume, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + duration);

            osc.start(now);
            osc.stop(now + duration);
        } catch (e) {
            console.log('Audio not available');
        }
    }

    // 懸停音效 - 清脆的上升音調
    playHoverSound() {
        this.playTone(1200, 0.15, 'sine', 0.2);
    }

    // 點擊音效 - 中低音調
    playClickSound() {
        this.playTone(800, 0.12, 'sine', 0.25);
    }

    // 成功音效 - 雙音
    playSuccessSound() {
        this.playTone(600, 0.1, 'sine', 0.2);
        setTimeout(() => this.playTone(800, 0.1, 'sine', 0.2), 100);
    }
}

const soundEffect = new SoundEffect();

document.addEventListener('DOMContentLoaded', () => {
    const visualizer = document.getElementById('visualizer');
    const glow = document.querySelector('.bg-glow');
    const barCount = 30;

    // 1. 生成音量跳動條
    for (let i = 0; i < barCount; i++) {
        const bar = document.createElement('div');
        bar.className = 'bar';
        
        // 賦予隨機的動畫延遲與速度，模擬真實音頻
        const delay = Math.random() * 1.5;
        const duration = 0.6 + Math.random() * 0.8;
        
        bar.style.animationDelay = `-${delay}s`;
        bar.style.animationDuration = `${duration}s`;
        
        visualizer.appendChild(bar);
    }

    // 2. 背景微光追蹤滑鼠 (優化平滑度)
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // 使用 RequestAnimationFrame 讓追蹤更滑順
    function animateGlow() {
        // 緩動公式 (Easing)
        glowX += (mouseX - glowX - 300) * 0.1;
        glowY += (mouseY - glowY - 300) * 0.1;
        
        glow.style.transform = `translate(${glowX}px, ${glowY}px)`;
        requestAnimationFrame(animateGlow);
    }
    animateGlow();
});

// 3. 點擊聲波效果
document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    
    const x = e.clientX;
    const y = e.clientY;
    
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    document.body.appendChild(ripple);
    
    // 播放點擊音效
    soundEffect.playClickSound();
    
    // 動畫結束後移除元素
    setTimeout(() => {
        ripple.remove();
    }, 1000);
});

// 4. 重新載入按鈕功能
function retry() {
    const btn = document.querySelector('.btn');
    btn.innerText = '正在嘗試重新連線...';
    btn.disabled = true;
    btn.style.opacity = '0.6';

    // 播放成功音效
    soundEffect.playSuccessSound();

    setTimeout(() => {
        window.location.reload();
    }, 1000);
}

// 5. 為按鈕添加悬停和点击音效
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('.btn');
    
    btn.addEventListener('mouseenter', () => {
        soundEffect.playHoverSound();
    });
    
    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // 防止觸發全局點擊事件
    });
});