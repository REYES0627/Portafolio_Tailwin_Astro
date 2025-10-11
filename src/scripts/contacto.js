// ============================================
// FORMULARIO DE CONTACTO - SCRIPT
// ============================================
// Archivo: src/scripts/contacto.js
// Descripción: Maneja la validación y envío del
// formulario de contacto con efectos visuales
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // ============================================
  // OBTENER ELEMENTOS DEL DOM
  // ============================================
  const formulario = document.getElementById('formulario-contacto');
  const nombreInput = document.getElementById('nombre');
  const correoInput = document.getElementById('correo');
  const mensajeInput = document.getElementById('mensaje');
  const botonEnviar = formulario.querySelector('button[type="submit"]');
  const mensajeEstado = document.getElementById('mensaje-estado');

  // Verificar que los elementos existen
  if (!formulario) {
    console.warn('No se encontró el formulario de contacto');
    return;
  }

  // ============================================
  // VALIDACIÓN EN TIEMPO REAL
  // ============================================
  
  // Validar nombre (solo letras y espacios)
  nombreInput?.addEventListener('input', (e) => {
    const valor = e.target.value;
    const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]*$/;
    
    if (!soloLetras.test(valor)) {
      e.target.value = valor.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
    }
  });

  // Validar email en tiempo real
  correoInput?.addEventListener('blur', (e) => {
    const email = e.target.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email && !emailRegex.test(email)) {
      mostrarError(e.target, 'Por favor, ingresa un correo válido');
    } else {
      removerError(e.target);
    }
  });

  // ============================================
  // EFECTOS VISUALES EN LOS INPUTS
  // ============================================
  
  // Agregar efecto de "typing" (animación al escribir)
  const inputs = [nombreInput, correoInput, mensajeInput];
  
  inputs.forEach(input => {
    if (!input) return;
    
    // Efecto al empezar a escribir
    input.addEventListener('focus', () => {
      input.parentElement.classList.add('campo-activo');
    });
    
    // Efecto al dejar de escribir
    input.addEventListener('blur', () => {
      if (!input.value) {
        input.parentElement.classList.remove('campo-activo');
      }
    });
  });

  // ============================================
  // MANEJO DEL ENVÍO DEL FORMULARIO
  // ============================================
  formulario.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Validar todos los campos
    if (!validarFormulario()) {
      return;
    }
    
    // Deshabilitar botón mientras se envía
    botonEnviar.disabled = true;
    botonEnviar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    
    // Obtener datos del formulario
    const datos = {
      nombre: nombreInput.value.trim(),
      correo: correoInput.value.trim(),
      mensaje: mensajeInput.value.trim()
    };
    
    try {
      // Simular envío (reemplaza con tu lógica de backend)
      await simularEnvio(datos);
      
      // Mostrar mensaje de éxito
      mostrarMensaje('exito', '¡Mensaje enviado con éxito! Te responderé pronto 🎉');
      
      // Limpiar formulario
      formulario.reset();
      
      // Efecto de confeti (opcional)
      // lanzarConfeti(); // Descomentar si tienes la librería canvas-confetti
      
    } catch (error) {
      // Mostrar mensaje de error
      mostrarMensaje('error', 'Hubo un error al enviar el mensaje. Inténtalo de nuevo 😔');
      console.error('Error:', error);
    } finally {
      // Restaurar botón
      botonEnviar.disabled = false;
      botonEnviar.innerHTML = `
        <span class="relative flex items-center justify-center gap-2">
          <i class="fas fa-paper-plane"></i>
          Enviar Mensaje
          <i class="fas fa-arrow-right"></i>
        </span>
      `;
    }
  });

  // ============================================
  // FUNCIÓN DE VALIDACIÓN COMPLETA
  // ============================================
  function validarFormulario() {
    let esValido = true;
    
    // Validar nombre
    if (!nombreInput.value.trim()) {
      mostrarError(nombreInput, 'El nombre es requerido');
      esValido = false;
    } else if (nombreInput.value.trim().length < 3) {
      mostrarError(nombreInput, 'El nombre debe tener al menos 3 caracteres');
      esValido = false;
    } else {
      removerError(nombreInput);
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correoInput.value.trim()) {
      mostrarError(correoInput, 'El correo es requerido');
      esValido = false;
    } else if (!emailRegex.test(correoInput.value)) {
      mostrarError(correoInput, 'Por favor, ingresa un correo válido');
      esValido = false;
    } else {
      removerError(correoInput);
    }
    
    // Validar mensaje
    if (!mensajeInput.value.trim()) {
      mostrarError(mensajeInput, 'El mensaje es requerido');
      esValido = false;
    } else if (mensajeInput.value.trim().length < 10) {
      mostrarError(mensajeInput, 'El mensaje debe tener al menos 10 caracteres');
      esValido = false;
    } else {
      removerError(mensajeInput);
    }
    
    return esValido;
  }

  // ============================================
  // MOSTRAR ERROR EN UN CAMPO
  // ============================================
  function mostrarError(input, mensaje) {
    // Remover error anterior si existe
    removerError(input);
    
    // Agregar clase de error al input
    input.classList.add('input-error');
    
    // Crear elemento de mensaje de error
    const mensajeError = document.createElement('div');
    mensajeError.className = 'mensaje-error';
    mensajeError.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${mensaje}`;
    
    // Insertar después del input
    input.parentElement.appendChild(mensajeError);
    
    // Hacer vibrar el input
    input.style.animation = 'shake 0.5s';
    setTimeout(() => {
      input.style.animation = '';
    }, 500);
  }

  // ============================================
  // REMOVER ERROR DE UN CAMPO
  // ============================================
  function removerError(input) {
    input.classList.remove('input-error');
    
    const mensajeError = input.parentElement.querySelector('.mensaje-error');
    if (mensajeError) {
      mensajeError.remove();
    }
  }

  // ============================================
  // MOSTRAR MENSAJE DE ESTADO
  // ============================================
  function mostrarMensaje(tipo, texto) {
    mensajeEstado.className = `mensaje-estado ${tipo}`;
    mensajeEstado.textContent = texto;
    mensajeEstado.classList.remove('hidden');
    
    // Ocultar después de 5 segundos
    setTimeout(() => {
      mensajeEstado.classList.add('hidden');
    }, 5000);
  }

  // ============================================
  // SIMULAR ENVÍO (reemplazar con tu backend)
  // ============================================
  function simularEnvio(datos) {
    return new Promise((resolve, reject) => {
      // Simular delay de red
      setTimeout(() => {
        // Aquí va tu lógica de envío real
        // Por ejemplo: fetch, axios, emailjs, etc.
        
        console.log('Datos a enviar:', datos);
        
        // Simular éxito (90% de probabilidad)
        if (Math.random() > 0.1) {
          resolve();
        } else {
          // Simular error ocasional
          reject(new Error('Error de red'));
        }
      }, 2000);
    });
  }

  // ============================================
  // EFECTO DE CONFETI (OPCIONAL)
  // ============================================
  // Necesitas instalar: npm install canvas-confetti
  // O agregar el script: <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js"></script>
  
  function lanzarConfeti() {
    // Verificar si la librería está disponible
    if (typeof confetti === 'undefined') {
      console.log('Librería confetti no disponible');
      return;
    }
    
    const duracion = 2000; // 2 segundos
    const finalizacion = Date.now() + duracion;
    
    const colors = ['#00f7ff', '#a855f7', '#00ff95', '#ffffff'];
    
    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < finalizacion) {
        requestAnimationFrame(frame);
      }
    }());
  }

  // ============================================
  // CONTADOR DE CARACTERES PARA TEXTAREA
  // ============================================
  if (mensajeInput) {
    const maxCaracteres = 500;
    
    // Crear elemento contador
    const contador = document.createElement('div');
    contador.className = 'contador-caracteres';
    contador.textContent = `0 / ${maxCaracteres}`;
    mensajeInput.parentElement.appendChild(contador);
    
    // Actualizar contador al escribir
    mensajeInput.addEventListener('input', () => {
      const longitud = mensajeInput.value.length;
      contador.textContent = `${longitud} / ${maxCaracteres}`;
      
      // Cambiar color si se acerca al límite
      if (longitud > maxCaracteres * 0.9) {
        contador.style.color = '#ef4444';
      } else if (longitud > maxCaracteres * 0.7) {
        contador.style.color = '#facc15';
      } else {
        contador.style.color = '#a855f7';
      }
      
      // Limitar caracteres
      if (longitud > maxCaracteres) {
        mensajeInput.value = mensajeInput.value.substring(0, maxCaracteres);
      }
    });
  }

  // ============================================
  // ANIMACIÓN DE ESCRITURA EN LABELS
  // ============================================
  const labels = formulario.querySelectorAll('label');
  labels.forEach((label, index) => {
    label.style.opacity = '0';
    label.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
  });

  // ============================================
  // INTEGRACIÓN CON EMAILJS (OPCIONAL)
  // ============================================
  /*
  // Descomenta esto si quieres usar EmailJS
  // 1. Registrate en: https://www.emailjs.com/
  // 2. Agrega este script en tu HTML: 
  //    <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
  // 3. Reemplaza simularEnvio con esto:
  
  function enviarConEmailJS(datos) {
    return emailjs.send(
      'TU_SERVICE_ID',      // Tu Service ID
      'TU_TEMPLATE_ID',     // Tu Template ID
      {
        from_name: datos.nombre,
        from_email: datos.correo,
        message: datos.mensaje
      },
      'TU_PUBLIC_KEY'       // Tu Public Key
    );
  }
  */

  // ============================================
  // AUTO-GUARDADO EN LOCALSTORAGE (OPCIONAL)
  // ============================================
  // NOTA: Si tu docente no permite localStorage, NO uses esta sección
  
  /*
  // Guardar al escribir (draft automático)
  inputs.forEach(input => {
    if (!input) return;
    
    input.addEventListener('input', () => {
      localStorage.setItem(`contacto_${input.name}`, input.value);
    });
  });
  
  // Restaurar al cargar la página
  inputs.forEach(input => {
    if (!input) return;
    
    const valorGuardado = localStorage.getItem(`contacto_${input.name}`);
    if (valorGuardado) {
      input.value = valorGuardado;
    }
  });
  
  // Limpiar localStorage al enviar exitosamente
  formulario.addEventListener('submit', (e) => {
    if (!e.defaultPrevented) {
      inputs.forEach(input => {
        if (input) {
          localStorage.removeItem(`contacto_${input.name}`);
        }
      });
    }
  });
  */

  console.log('✓ Formulario de contacto inicializado correctamente');
});