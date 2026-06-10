// Manejo del scroll para el diseño del Navbar
window.addEventListener('scroll', () => {
    const nav = document.getElementById('mainNav');
    if (window.scrollY > 80) {
        nav.classList.add('nav-scrolled');
    } else {
        nav.classList.remove('nav-scrolled');
    }
});

// Mensaje opcional en consola para verificar que carga bien
console.log("The Sharp Cut Studio - Web Ready");