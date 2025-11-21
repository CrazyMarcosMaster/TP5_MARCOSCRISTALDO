document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formExamen");
    const mensaje = document.getElementById("msj-examen");

    form.style.opacity = 0;
    setTimeout(()=> form.style.transition="0.5s ease",50);
    setTimeout(()=> form.style.opacity=1,100);

    form.addEventListener("submit", e => {
        e.preventDefault();
        const preguntas = ["p1","p2","p3","p4","p5"];
        let valido = true;

        for(const p of preguntas){
            const input = form[p].tagName === "SELECT" ? form[p].value.trim() : form[p].value.trim();
            if(!input){ valido=false; break; }
        }

        if(!valido){
            mostrarMensaje("Complete todas las preguntas antes de enviar", "error");
            return;
        }

        mostrarMensaje("Examen enviado con éxito", "success");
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
