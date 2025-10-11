// ============================================
// SPLASH SCREEN SCRIPT PERSONALIZADO
// ============================================
// Archivo: src/scripts/splash.js
// Descripción: Maneja la lógica de animación y
// ocultamiento de la pantalla de presentación
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // ============================================
  // OBTENER ELEMENTO DEL DOM
  // ============================================
  const splash = document.getElementById('intro-splash');
  
  // Si no existe el splash en la página, salir
  if (!splash) return;

  // ============================================
  // APLICAR COLOR PERSONALIZADO
  // ============================================
  // Obtener el color del atributo data-color
  const colorPrimario = splash.getAttribute('data-color') || '#00f7ff';
  
  // Aplicar el color al título
  const titulo = splash.querySelector('.splash-title');
  if (titulo) {
    titulo.style.background = `linear-gradient(135deg, ${colorPrimario}, #ffffff)`;
    titulo.style.webkitBackgroundClip = 'text';
    titulo.style.backgroundClip = 'text';
  }
  
  // Aplicar el color a los elementos de información
  const infoItems = splash.querySelectorAll('.info-item');
  infoItems.forEach(item => {
    item.style.color = colorPrimario;
  });
  
  // Aplicar el color al marco de la foto
  const profileFrame = splash.querySelector('.profile-frame');
  if (profileFrame) {
    profileFrame.style.background = `linear-gradient(135deg, ${colorPrimario}, #0066ff, ${colorPrimario})`;
    profileFrame.style.boxShadow = `0 0 20px ${colorPrimario}, 0 0 40px ${colorPrimario}80`;
  }
  
  // Aplicar el color al dragón
  const dragonBody = splash.querySelector('.dragon-body');
  if (dragonBody) {
    dragonBody.style.background = `linear-gradient(135deg, ${colorPrimario}, #0066ff)`;
  }
  
  // Aplicar el color a la barra de carga
  const loaderBar = splash.querySelector('.loader-bar');
  if (loaderBar) {
    loaderBar.style.background = `linear-gradient(90deg, ${colorPrimario}, #ffffff, ${colorPrimario})`;
    loaderBar.style.boxShadow = `0 0 10px ${colorPrimario}`;
  }

  // ============================================
  // CONFIGURACIÓN DE TIEMPOS
  // ============================================
  const TIEMPO_VISIBLE = 3000; // Tiempo visible (3 segundos)
  const TIEMPO_FADE_OUT = 800;  // Tiempo de fade out (0.8s)

  // ============================================
  // TEMPORIZADOR PRINCIPAL
  // ============================================
  setTimeout(() => {
    
    // Agregar clase 'hide' para activar la transición CSS
    splash.classList.add('hide');

    // ============================================
    // LIMPIEZA DEL DOM
    // ============================================
    const onTransitionEnd = () => {
      // Remover el event listener
      splash.removeEventListener('transitionend', onTransitionEnd);
      
      // Eliminar el splash del DOM
      splash.remove();
      
      // Disparar evento personalizado (opcional)
      document.dispatchEvent(new CustomEvent('splashComplete'));
    };

    // Escuchar el fin de la transición
    splash.addEventListener('transitionend', onTransitionEnd);

    // ============================================
    // FALLBACK DE SEGURIDAD
    // ============================================
    // Si la transición no se dispara, forzar eliminación
    setTimeout(() => {
      if (document.getElementById('intro-splash')) {
        splash.remove();
      }
    }, TIEMPO_FADE_OUT + 100);

  }, TIEMPO_VISIBLE);
});

// ============================================
// PREVENCIÓN DE FLASH EN NAVEGACIÓN
// ============================================
// Evitar que el splash se muestre en back/forward
window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    const splash = document.getElementById('intro-splash');
    if (splash) {
      splash.remove();
    }
  }
});