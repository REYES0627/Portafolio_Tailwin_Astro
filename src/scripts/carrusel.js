// ============================================
// CARRUSEL - SCRIPT
// ============================================
// Archivo: src/scripts/carrusel.js
// Descripción: Maneja la funcionalidad del carrusel
// de imágenes en la página de inicio
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // ============================================
  // OBTENER ELEMENTOS DEL DOM
  // ============================================
  const carousel = document.getElementById('carousel');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  // Verificar que los elementos existen
  if (!carousel || !prevBtn || !nextBtn) {
    console.warn('No se encontraron los elementos del carrusel');
    return;
  }

  // Obtener todos los slides
  const slides = carousel.querySelectorAll('.carousel-item');
  
  // Verificar que hay slides
  if (slides.length === 0) {
    console.warn('No se encontraron slides en el carrusel');
    return;
  }

  // ============================================
  // VARIABLES DE CONTROL
  // ============================================
  let currentSlide = 0;
  const totalSlides = slides.length;

  // ============================================
  // FUNCIÓN PARA MOSTRAR UN SLIDE ESPECÍFICO
  // ============================================
  function showSlide(index) {
    // Remover la clase 'active' de todos los slides
    slides.forEach(slide => {
      slide.classList.remove('active');
    });

    // Asegurar que el índice esté en el rango válido
    if (index >= totalSlides) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = totalSlides - 1;
    } else {
      currentSlide = index;
    }

    // Agregar la clase 'active' al slide actual
    slides[currentSlide].classList.add('active');
  }

  // ============================================
  // FUNCIÓN PARA SIGUIENTE SLIDE
  // ============================================
  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  // ============================================
  // FUNCIÓN PARA SLIDE ANTERIOR
  // ============================================
  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  // ============================================
  // EVENT LISTENERS DE LOS BOTONES
  // ============================================
  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  // ============================================
  // NAVEGACIÓN CON TECLADO
  // ============================================
  document.addEventListener('keydown', (event) => {
    // Flecha derecha → siguiente
    if (event.key === 'ArrowRight') {
      nextSlide();
    }
    // Flecha izquierda → anterior
    else if (event.key === 'ArrowLeft') {
      prevSlide();
    }
  });

  // ============================================
  // AUTO-PLAY AUTOMÁTICO
  // ============================================
  let autoPlayInterval;
  
  // Función para iniciar el auto-play
  function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
      nextSlide();
    }, 4000); // Cambiar cada 4 segundos
  }
  
  // Función para detener el auto-play
  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }
  
  // Iniciar auto-play al cargar la página
  startAutoPlay();
  
  // Pausar auto-play cuando el usuario pasa el mouse por encima
  carousel.addEventListener('mouseenter', stopAutoPlay);
  
  // Reanudar auto-play cuando el mouse sale del carrusel
  carousel.addEventListener('mouseleave', startAutoPlay);
  
  // Reiniciar el timer cuando el usuario hace click en los botones
  prevBtn.addEventListener('click', () => {
    stopAutoPlay();
    startAutoPlay(); // Reiniciar el timer
  });
  
  nextBtn.addEventListener('click', () => {
    stopAutoPlay();
    startAutoPlay(); // Reiniciar el timer
  });

  // ============================================
  // SOPORTE PARA GESTOS TÁCTILES (MÓVILES)
  // ============================================
  let touchStartX = 0;
  let touchEndX = 0;

  // Detectar inicio del toque
  carousel.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].screenX;
  });

  // Detectar fin del toque
  carousel.addEventListener('touchend', (event) => {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
  });

  // Manejar el gesto de deslizamiento
  function handleSwipe() {
    const swipeThreshold = 50; // Píxeles mínimos para considerar un swipe
    
    if (touchEndX < touchStartX - swipeThreshold) {
      // Swipe a la izquierda → siguiente
      nextSlide();
    }
    
    if (touchEndX > touchStartX + swipeThreshold) {
      // Swipe a la derecha → anterior
      prevSlide();
    }
  }

  // ============================================
  // INICIALIZACIÓN
  // ============================================
  // Asegurar que el primer slide esté activo
  showSlide(0);
  
  console.log('✓ Carrusel inicializado correctamente');
  console.log(`Total de slides: ${totalSlides}`);
});