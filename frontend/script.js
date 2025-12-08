document.addEventListener("DOMContentLoaded", () => {
    const abrirBtn = document.getElementById("btn-registrar");
    const modal = document.getElementById("modal-registrar");
    const cerrarBtn = document.getElementById("cerrar-modal");

    abrirBtn.addEventListener("click", (e) => {
        e.preventDefault(); // evita que el enlace recargue la página
        modal.style.display = "flex";
    });

    cerrarBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    const form = document.getElementById("form-registro");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("¡registro enviado!"); // luego se conectará al backend
        modal.style.display = "none";
        form.reset();
    });
});
