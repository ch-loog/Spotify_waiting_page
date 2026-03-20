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

    setTimeout(() => {
        window.location.reload();
    }, 1000);
}