// ============================================
// PARTÍCULAS DEL CURSOR - VERSIÓN AVANZADA
// ============================================
// Archivo: src/scripts/cursor-particles.js
// Descripción: Efecto avanzado de partículas con
// múltiples colores y formas siguiendo al cursor
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // ============================================
  // CONFIGURACIÓN AVANZADA
  // ============================================
  const config = {
    colors: ['#00f7ff', '#0066ff', '#00ffff', '#ffffff', '#4ecdc4'],
    shapes: ['circle', 'star', 'square'],
    particleCount: 3,
    maxParticles: 100, // Límite para rendimiento
    particleSize: 6,
    glowIntensity: 15,
    trailEffect: true,
  };

  let particles = [];
  let mouseX = 0;
  let mouseY = 0;
  let isMouseMoving = false;

  // ============================================
  // CLASE PARTÍCULA AVANZADA
  // ============================================
  class AdvancedParticle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.size = Math.random() * config.particleSize + 3;
      this.speedX = (Math.random() - 0.5) * 3;
      this.speedY = (Math.random() - 0.5) * 3;
      this.life = 100;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 5;
      
      // Color aleatorio del array
      this.color = config.colors[Math.floor(Math.random() * config.colors.length)];
      
      // Forma aleatoria
      this.shape = config.shapes[Math.floor(Math.random() * config.shapes.length)];
      
      this.element = this.createElement();
      document.body.appendChild(this.element);
    }

    createElement() {
      const el = document.createElement('div');
      el.className = 'cursor-particle-advanced';
      
      let shapeStyle = '';
      switch(this.shape) {
        case 'circle':
          shapeStyle = 'border-radius: 50%;';
          break;
        case 'star':
          shapeStyle = 'clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);';
          break;
        case 'square':
          shapeStyle = 'border-radius: 2px; transform: rotate(45deg);';
          break;
      }
      
      el.style.cssText = `
        position: fixed;
        width: ${this.size}px;
        height: ${this.size}px;
        background: ${this.color};
        ${shapeStyle}
        pointer-events: none;
        z-index: 9998;
        box-shadow: 
          0 0 ${config.glowIntensity}px ${this.color},
          0 0 ${config.glowIntensity * 2}px ${this.color};
        left: ${this.x}px;
        top: ${this.y}px;
        will-change: transform, opacity;
      `;
      
      return el;
    }

    update() {
      this.life -= 2;
      
      // Movimiento
      this.x += this.speedX;
      this.y += this.speedY;
      
      // Rotación
      this.rotation += this.rotationSpeed;
      
      // Física
      this.speedY += 0.08; // Gravedad
      this.speedX *= 0.99; // Fricción
      
      // Opacidad
      const opacity = Math.max(0, this.life / 100);
      const scale = opacity;
      
      // Actualizar DOM
      this.element.style.left = `${this.x}px`;
      this.element.style.top = `${this.y}px`;
      this.element.style.opacity = opacity;
      this.element.style.transform = `scale(${scale}) rotate(${this.rotation}deg)`;
      
      return this.life > 0;
    }

    remove() {
      if (this.element && this.element.parentNode) {
        this.element.parentNode.removeChild(this.element);
      }
    }
  }

  // ============================================
  // CREAR PARTÍCULAS
  // ============================================
  function createParticles(x, y) {
    // Limitar número de partículas para rendimiento
    if (particles.length >= config.maxParticles) {
      return;
    }
    
    for (let i = 0; i < config.particleCount; i++) {
      particles.push(new AdvancedParticle(x, y));
    }
  }

  // ============================================
  // ANIMACIÓN PRINCIPAL
  // ============================================
  function animate() {
    particles = particles.filter(particle => {
      const alive = particle.update();
      if (!alive) {
        particle.remove();
      }
      return alive;
    });
    
    requestAnimationFrame(animate);
  }

  // ============================================
  // EVENTOS DE MOUSE
  // ============================================
  let throttleTimer;
  
  document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    isMouseMoving = true;
    
    // Throttle para mejor rendimiento
    if (!throttleTimer) {
      createParticles(mouseX, mouseY);
      
      throttleTimer = setTimeout(() => {
        throttleTimer = null;
      }, 16); // ~60 FPS
    }
  });

  // Explosión de partículas al hacer click
  document.addEventListener('click', (event) => {
    for (let i = 0; i < 20; i++) {
      particles.push(new AdvancedParticle(event.clientX, event.clientY));
    }
  });

  // Detener creación cuando el mouse no se mueve
  setInterval(() => {
    isMouseMoving = false;
  }, 100);

  // ============================================
  // INICIAR
  // ============================================
  animate();
  console.log('✓ Partículas avanzadas del cursor activadas');
  console.log(`Colores: ${config.colors.length} | Formas: ${config.shapes.length}`);
});