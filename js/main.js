// Funcionalidad JavaScript para el portal de la librería

// Función para confirmar envío de formulario de contacto
function confirmarEnvio() {
  const formulario = document.querySelector("form");
  if (formulario) {
    formulario.addEventListener("submit", function (e) {
      const nombre = document.getElementById("nombre").value;
      const email = document.getElementById("email").value;
      const asunto = document.getElementById("asunto").value;
      const comentario = document.getElementById("comentario").value;

      if (!nombre || !email || !asunto || !comentario) {
        alert("Por favor, completa todos los campos del formulario.");
        e.preventDefault();
        return false;
      }

      // Validar formato de email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Por favor, ingresa un correo electrónico válido.");
        e.preventDefault();
        return false;
      }

      return true;
    });
  }
}

// Función para animar las tarjetas de libros y autores
function animarTarjetas() {
  const tarjetas = document.querySelectorAll(".card");
  tarjetas.forEach((tarjeta, index) => {
    // Añadir un pequeño retraso para crear un efecto escalonado
    tarjeta.style.animationDelay = `${index * 0.1}s`;
    tarjeta.classList.add("animar");
  });
}

// Función para filtrar libros/autores (para futuras implementaciones)
function filtrarContenido() {
  const buscador = document.getElementById("buscador");
  if (buscador) {
    buscador.addEventListener("input", function () {
      const filtro = this.value.toLowerCase();
      const tarjetas = document.querySelectorAll(".card");

      tarjetas.forEach((tarjeta) => {
        const texto = tarjeta.textContent.toLowerCase();
        if (texto.includes(filtro)) {
          tarjeta.style.display = "block";
        } else {
          tarjeta.style.display = "none";
        }
      });
    });
  }
}

// Función para inicializar la página
document.addEventListener("DOMContentLoaded", function () {
  // Confirmar envío de formulario
  confirmarEnvio();

  // Animar tarjetas
  animarTarjetas();

  // Filtrar contenido
  filtrarContenido();

  // Efecto de desplazamiento suave para anclas
  const enlaces = document.querySelectorAll('a[href^="#"]');
  enlaces.forEach((enlace) => {
    enlace.addEventListener("click", function (e) {
      const destino = document.querySelector(this.getAttribute("href"));
      if (destino) {
        e.preventDefault();
        destino.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });
});

// Efecto de hover para las tarjetas
document.addEventListener("mouseover", function (e) {
  if (e.target.closest(".card")) {
    e.target.closest(".card").style.transform = "scale(1.02)";
    e.target.closest(".card").style.transition = "transform 0.3s ease";
  }
});

document.addEventListener("mouseout", function (e) {
  if (e.target.closest(".card")) {
    e.target.closest(".card").style.transform = "scale(1)";
  }
});
