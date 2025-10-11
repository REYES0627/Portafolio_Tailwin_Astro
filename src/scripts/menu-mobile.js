// ============================================
// MENÚ MÓVIL - SCRIPT
// ============================================
// Archivo: src/scripts/menu-mobile.js
// Descripción: Maneja la funcionalidad del menú
// responsive en dispositivos móviles
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // ============================================
  // OBTENER ELEMENTOS DEL DOM
  // ============================================
  const mobileMenuButton = document.getElementById('mobileMenuButton');
  const mobileMenu = document.getElementById('mobileMenu');
  const navMenu = document.getElementById('navMenu');

  // Verificar que los elementos existen
  if (!mobileMenuButton || !mobileMenu) {
    console.warn('No se encontraron los elementos del menú móvil');
    return;
  }

  // ============================================
  // TOGGLE DEL MENÚ MÓVIL
  // ============================================
  // Abrir/Cerrar menú al hacer click en el botón
  mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    
    // También toggle en el menú desktop (si existe)
    if (navMenu) {
      navMenu.classList.toggle('nav-menu-open');
    }

    // Cambiar el icono del botón (opcional)
    toggleMenuIcon();
  });

  // ============================================
  // CERRAR MENÚ AL HACER CLICK EN UN ENLACE
  // ============================================
  const mobileLinks = mobileMenu.querySelectorAll('.nav-link-mobile');
  
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Cerrar el menú
      mobileMenu.classList.add('hidden');
      
      // Remover clase del menú desktop
      if (navMenu) {
        navMenu.classList.remove('nav-menu-open');
      }

      // Restaurar icono
      resetMenuIcon();
    });
  });

  // ============================================
  // CERRAR MENÚ AL HACER CLICK FUERA DE ÉL
  // ============================================
  document.addEventListener('click', (event) => {
    const target = event.target;
    
    // Si el click NO es en el contenedor del nav y el menú está abierto
    if (!target.closest('.nav-container') && 
        !mobileMenu.classList.contains('hidden')) {
      
      // Cerrar el menú
      mobileMenu.classList.add('hidden');
      
      // Remover clase del menú desktop
      if (navMenu) {
        navMenu.classList.remove('nav-menu-open');
      }

      // Restaurar icono
      resetMenuIcon();
    }
  });

  // ============================================
  // CERRAR MENÚ AL PRESIONAR ESC
  // ============================================
  document.addEventListener('keydown', (event) => {
    // Si se presiona la tecla ESC (código 27)
    if (event.key === 'Escape' && 
        !mobileMenu.classList.contains('hidden')) {
      
      // Cerrar el menú
      mobileMenu.classList.add('hidden');
      
      // Remover clase del menú desktop
      if (navMenu) {
        navMenu.classList.remove('nav-menu-open');
      }

      // Restaurar icono
      resetMenuIcon();
    }
  });

  // ============================================
  // FUNCIONES AUXILIARES PARA EL ICONO
  // ============================================
  
  // Cambiar icono de hamburguesa a X
  function toggleMenuIcon() {
    const menuIcon = mobileMenuButton.querySelector('.menu-icon path');
    if (menuIcon) {
      const isOpen = !mobileMenu.classList.contains('hidden');
      
      if (isOpen) {
        // Cambiar a icono X
        menuIcon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
      } else {
        // Cambiar a icono hamburguesa
        menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
      }
    }
  }

  // Restaurar icono hamburguesa
  function resetMenuIcon() {
    const menuIcon = mobileMenuButton.querySelector('.menu-icon path');
    if (menuIcon) {
      menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
    }
  }

  // ============================================
  // AJUSTAR AL CAMBIAR TAMAÑO DE VENTANA
  // ============================================
  window.addEventListener('resize', () => {
    // Si la ventana se hace más grande que 768px
    if (window.innerWidth > 768) {
      // Cerrar el menú móvil
      mobileMenu.classList.add('hidden');
      
      // Remover clase del menú desktop
      if (navMenu) {
        navMenu.classList.remove('nav-menu-open');
      }

      // Restaurar icono
      resetMenuIcon();
    }
  });
});