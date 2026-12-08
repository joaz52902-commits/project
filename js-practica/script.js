const titulo = document.querySelector("#titulo");   // busca el elemento con id "titulo"                        // le cambia el texto
const boton = document.querySelector("#boton");

let i = 0
boton.addEventListener("click", () => {i += 1
    titulo.textContent = `¡Me hicieron clic! ${i}`;
});