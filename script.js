// Esperar a que el DOM cargue
document.addEventListener("DOMContentLoaded", () => {

  // === BOTONES DEL HERO ===
  const btnExplorar = document.querySelector(".btn-primary");
  const btnSubir = document.querySelector(".btn-secondary");

  const seccionPublicaciones = document.querySelector("#publicaciones");
  const seccionFormulario = document.querySelector(".share-sound");

  btnExplorar.addEventListener("click", () => {
    seccionPublicaciones.scrollIntoView({ behavior: "smooth" });
  });

  btnSubir.addEventListener("click", () => {
    seccionFormulario.scrollIntoView({ behavior: "smooth" });
  });


  // === MENÚ RESPONSIVE ===
  const menuIcon = document.getElementById("menuIcon");
  const navLinks = document.getElementById("navLinks");
  const overlay = document.getElementById("overlay");

  // Abrir/cerrar menú
  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    overlay.classList.toggle("active");
  });

  // Cerrar si se hace clic en el fondo oscuro
  overlay.addEventListener("click", () => {
    navLinks.classList.remove("active");
    overlay.classList.remove("active");
  });

  // === NAVEGACIÓN ENTRE SECCIONES ===
  const links = document.querySelectorAll(".nav-links a");

  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const texto = link.textContent.trim();

      // Detectar a qué sección ir según el texto
      switch (texto) {
        case "🏠 Inicio":
          window.scrollTo({ top: 0, behavior: "smooth" });
          break;
        case "💬 Comunidad":
          seccionPublicaciones.scrollIntoView({ behavior: "smooth" });
          break;
        case "📩 Contacto":
          seccionFormulario.scrollIntoView({ behavior: "smooth" });
          break;
        case "⚙️ Cómo funciona":
          document.querySelector("#como-funciona").scrollIntoView({ behavior: "smooth" });
          break;
      }

      // Cerrar menú después de hacer clic
      navLinks.classList.remove("active");
      overlay.classList.remove("active");
    });
  });


  // === BOTÓN "ENVIAR" ===
  const botonEnviar = document.querySelector(".share-sound button");

  botonEnviar.addEventListener("click", () => {
    // Capturar los valores de los campos
    const nombre = document.querySelector('.share-sound input[placeholder="Nombre"]').value;
    const correo = document.querySelector('.share-sound input[placeholder="Correo electrónico"]').value;
    const enlace = document.querySelector('.share-sound input[placeholder="Enlace de tu publicación"]').value;
    const mood = document.querySelector('.share-sound input[placeholder="Describe tu estado de ánimo"]').value;

    // Validación básica
    if (!nombre || !correo || !enlace || !mood) {
      alert("Por favor completa todos los campos antes de enviar 🎶");
      return;
    }

    // Mostrar mensaje de confirmación
    alert(`¡Gracias ${nombre}! 🎵\nTu estado de ánimo ha sido compartido con MusicMood.`);

    // Limpiar campos
    document.querySelectorAll(".share-sound input").forEach(input => input.value = "");
  });

});
