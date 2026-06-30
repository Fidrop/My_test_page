/**
 * 粒子动画 - 漂浮的草元素之叶
 * 为纳西妲的个人页面增添梦幻效果
 */

(function () {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = document.documentElement.scrollHeight;
  }

  window.addEventListener('resize', () => {
    resizeCanvas();
  });

  // 监听内容变化（如懒加载）重新调整 canvas 高度
  const resizeObserver = new ResizeObserver(() => {
    resizeCanvas();
  });
  resizeObserver.observe(document.body);

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 6 + 2;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = Math.random() * 0.8 + 0.2;
      this.opacity = Math.random() * 0.5 + 0.15;
      this.shape = Math.random() > 0.5 ? 'leaf' : 'circle';
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.02;
      this.pulse = Math.random() * 2;
      this.pulseSpeed = 0.01 + Math.random() * 0.02;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = this.opacity + Math.sin(this.pulse) * 0.1;

      if (this.shape === 'leaf') {
        // 绘制叶子形状
        ctx.beginPath();
        ctx.moveTo(0, -this.size);
        ctx.quadraticCurveTo(this.size, 0, 0, this.size);
        ctx.quadraticCurveTo(-this.size, 0, 0, -this.size);
        ctx.fillStyle = '#a8e6cf';
        ctx.fill();
        // 叶脉
        ctx.beginPath();
        ctx.moveTo(0, -this.size * 0.6);
        ctx.lineTo(0, this.size * 0.6);
        ctx.strokeStyle = 'rgba(255,255,255,0.3)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      } else {
        // 发光圆点 - 草元素微粒
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size);
        gradient.addColorStop(0, '#d4edda');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;
      this.pulse += this.pulseSpeed;

      // 边界重置
      if (this.y > canvas.height + 20) {
        this.y = -20;
        this.x = Math.random() * canvas.width;
      }
      if (this.x > canvas.width + 20) {
        this.x = -20;
      } else if (this.x < -20) {
        this.x = canvas.width + 20;
      }
    }
  }

  function getTargetCount() {
    const densityOverride = window.__PARTICLE_DENSITY;
    let base;
    if (densityOverride !== undefined) {
      base = Math.floor((canvas.width * canvas.height) / 16000 * (densityOverride / 50));
    } else {
      base = Math.floor((canvas.width * canvas.height) / 8000);
    }
    return Math.max(5, Math.min(base, 100));
  }

  function initParticles() {
    const count = getTargetCount();
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 150) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(168, 230, 207, ${0.08 * (1 - distance / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    connectParticles();
    animationId = requestAnimationFrame(animate);
  }

  function start() {
    resizeCanvas();
    initParticles();
    if (animationId) cancelAnimationFrame(animationId);
    animate();
  }

  // 页面加载完成后启动
  if (document.readyState === 'complete') {
    start();
  } else {
    window.addEventListener('load', start);
  }

  // 窗口大小变化时重新初始化
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      resizeCanvas();
      initParticles();
    }, 300);
  });

  // 暴露密度控制接口
  window.__particlesReinit = function () {
    resizeCanvas();
    initParticles();
  };
})();
