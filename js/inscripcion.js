document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formInscripcion");
    const mensaje = document.getElementById("msj-inscripcion");

    // Animación inicial
    form.style.opacity = 0;
    setTimeout(()=> form.style.transition="0.6s ease",50);
    setTimeout(()=> form.style.opacity=1,100);

    form.addEventListener("submit", e => {
        e.preventDefault();

        const first = document.getElementById("first");
        const last = document.getElementById("last");
        const email = document.getElementById("email");
        const course = document.getElementById("courseSelect");

        // Validación individual
        if(!first.value.trim()){
            mostrarMensaje("Ingrese su nombre", "error");
            first.focus();
            return;
        }
        if(!last.value.trim()){
            mostrarMensaje("Ingrese su apellido", "error");
            last.focus();
            return;
        }
        if(!email.value.trim() || !/^\S+@\S+\.\S+$/.test(email.value.trim())){
            mostrarMensaje("Ingrese un correo válido", "error");
            email.focus();
            return;
        }
        if(!course.value){
            mostrarMensaje("Seleccione un curso", "error");
            course.focus();
            return;
        }

        mostrarMensaje(`¡${first.value} ${last.value} inscrito en ${course.value} con éxito!`, "success");

        form.reset();
    });

    function mostrarMensaje(texto, tipo){
        mensaje.textContent = texto;
        mensaje.className = tipo==="error"?"mensaje mensaje-error":"mensaje mensaje-success";
        mensaje.style.opacity=0;
        setTimeout(()=> mensaje.style.transition="0.5s ease",50);
        setTimeout(()=> mensaje.style.opacity=1,60);
        setTimeout(()=> mensaje.style.opacity=0,3000);
    }
});
