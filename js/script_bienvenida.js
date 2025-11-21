document.addEventListener('DOMContentLoaded', () => {
    // Solo ejecutar en index.html
    if (!window.location.pathname.endsWith("index.html") && window.location.pathname !== "/") return;

    const nombreMostrado = document.getElementById('nombreMostrado');

    // Revisar si ya hay un nombre guardado en la sesión
    let nombreCompleto = sessionStorage.getItem('nombreCompleto') || '';

    if(!nombreCompleto){
        let nombre = '';
        let apellido = '';

        while(!nombre){
            nombre = prompt("Ingrese su nombre:")?.trim() || '';
            if(!nombre) alert("El nombre no puede estar vacío.");
        }

        while(!apellido){
            apellido = prompt("Ingrese su apellido:")?.trim() || '';
            if(!apellido) alert("El apellido no puede estar vacío.");
        }

        nombreCompleto = `${nombre} ${apellido}`;
        sessionStorage.setItem('nombreCompleto', nombreCompleto);
    }

    // Mostrar el saludo con estilo moderno
    if(nombreMostrado){
        nombreMostrado.textContent = `¡Bienvenido, ${nombreCompleto}!`;
        nombreMostrado.classList.add("fade-in");
    }
});
