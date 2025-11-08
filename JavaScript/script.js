
// Cambiar entre secciones dinámicamente
const menuLinks = document.querySelectorAll(".menu");
const secciones = document.querySelectorAll(".contenido");

menuLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = link.getAttribute("data-section");

    // Quitar clase activa de otros menús
    menuLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    // Mostrar solo la sección seleccionada
    secciones.forEach(sec => {
      if (sec.id === target) {
        sec.classList.add("visible");
      } else {
        sec.classList.remove("visible");
      }
    });
  });
});

// Efecto suave al hacer clic en los menús
document.querySelectorAll('nav a').forEach(enlace => {
  enlace.addEventListener('click', e => {
    e.preventDefault();
    const seccion = document.querySelector(enlace.getAttribute('href'));
    seccion.scrollIntoView({ behavior: 'smooth' });
  });
});

// Pequeña animación al mostrar secciones
const secciones = document.querySelectorAll('section');
const mostrarSeccion = () => {
  secciones.forEach(sec => {
    const pos = sec.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      sec.style.opacity = 1;
      sec.style.transform = "translateY(0)";
    }
  });
};
window.addEventListener('scroll', mostrarSeccion);

// Inicializar opacidad
secciones.forEach(sec => {
  sec.style.opacity = 0;
  sec.style.transform = "translateY(40px)";
  sec.style.transition = "all 0.8s ease";
});
