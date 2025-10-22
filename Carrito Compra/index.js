const getCarrito = document.querySelector('.carrito');

// Asocia eventos a los botones para añadir cursos al carrito
function agregarCurso() {
    const botones = document.querySelectorAll('.agregar-carrito');
    const listaCarrito = document.querySelector('#lista-carrito tbody');

    // Recorre todos los botones con la clase .agregar-carrito
    botones.forEach(boton => {
        boton.addEventListener('click', (e) => {
            e.preventDefault();

            // Obtiene la información del curso desde la card correspondiente
            const infoCard = boton.closest('.info-card');
            const imagen = infoCard.parentElement.querySelector('.imagen-curso').getAttribute('src');
            const titulo = infoCard.querySelector('h4').textContent;
            const precio = infoCard.querySelector('.precio span').textContent;
            const id = boton.getAttribute('data-id');

            // Verifica si el curso ya está en el carrito
            const cursoExistente = listaCarrito.querySelector(`.borrar-curso[data-id="${id}"]`);

            if (cursoExistente) {
                // Si ya existe, aumenta la cantidad
                const fila = cursoExistente.closest('tr');
                const cantidadTotal = fila.querySelector('td:nth-child(4)');
                let cantidad = parseInt(cantidadTotal.textContent);
                cantidadTotal.textContent = ++cantidad;
            } else {
                // Si no existe, crea una nueva fila en el carrito
                const fila = document.createElement('tr');
                fila.innerHTML =
                    `<td><img src="${imagen}" width="200"></td>
                    <td>${titulo}</td>
                    <td>${precio}</td>
                    <td>1</td>
                    <td><a href="#" class="borrar-curso" data-id="${id}">x</a></td>`;
                listaCarrito.appendChild(fila);
            }

            // Guarda el contenido actualizado del carrito en localStorage
            localStorage.setItem("datosCarrito", listaCarrito.innerHTML);
        });
    });
}

// Asocia evento para eliminar un curso del carrito
function eliminarCurso() {
    const listaCarrito = document.querySelector('#lista-carrito tbody');

    listaCarrito.addEventListener('click', (e) => {
        if (e.target.classList.contains('borrar-curso')) {
            e.preventDefault();

            const fila = e.target.closest('tr');
            const cantidadCelda = fila.querySelector('td:nth-child(4)');
            const cantidad = parseInt(cantidadCelda.textContent);

            if (cantidad > 1) {
                cantidadCelda.textContent = cantidad - 1;
            } else {
                fila.remove();
            }
            // Actualiza el localStorage con el nuevo contenido del carrito
            localStorage.setItem("datosCarrito", listaCarrito.innerHTML);
        }
    });
}

// Asocia evento para vaciar completamente el carrito
function vaciarCarrito() {
    const listaCarrito = document.querySelector('#lista-carrito tbody');
    const btnVaciar = document.querySelector('#vaciar-carrito');

    btnVaciar.addEventListener('click', (e) => {
        e.preventDefault();
        listaCarrito.innerHTML = '';
        localStorage.removeItem("datosCarrito");
    });
}

// Carga los datos del carrito desde localStorage al iniciar la página
function cargarCarritoDesdeStorage() {
    const listaCarrito = document.querySelector('#lista-carrito tbody');
    const datosGuardados = localStorage.getItem("datosCarrito");
    if (datosGuardados) {
        listaCarrito.innerHTML = datosGuardados;
    }
}

// Inicializa todas las funciones
document.addEventListener('DOMContentLoaded', () => {
    agregarCurso();
    eliminarCurso();
    vaciarCarrito();
    cargarCarritoDesdeStorage();
});