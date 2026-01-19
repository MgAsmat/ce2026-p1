/**
 * Lógica para el menú móvil de la barra de navegación.
 * Se ejecuta una vez que todo el DOM ha sido cargado.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Referencias a elementos del DOM
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('#mobile-menu a');

    // Toggle para mostrar/ocultar el menú móvil
    if (menuButton) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            
            // Lógica para cambiar el icono del botón (hamburguesa <-> cerrar)
            const icon = menuButton.querySelector('svg');
            if (mobileMenu.classList.contains('hidden')) {
                // Icono de hamburguesa (abrir)
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />';
            } else {
                // Icono de X (cerrar)
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />';
            }
        });
    }


    // Cierra el menú móvil cuando se hace clic en un enlace interno
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Oculta el panel del menú
            mobileMenu.classList.add('hidden');
            
            // Restablece el icono del botón a la hamburguesa
            const icon = menuButton.querySelector('svg');
            if (icon) {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />';
            }
        });
    });
});
