// 1. Seleccionar todos los botones de agregar (¡No olvides el document!)
const botonesAgregar = document.querySelectorAll('.btn-agregar');
let cantidadItems = 0; // Variable para contar la cantidad de items en el carrito
let totalAcumulado = 0; // Variable para acumular el total del carrito


// 2. Recorrer la lista con forEach y escuchar el 'click'
botonesAgregar.forEach(boton => {
    boton.addEventListener('click', () => {
        // 3. Leer los datos exactos que pusiste en el HTML usando .dataset
        const nombre = boton.dataset.nombre;
        const precio = boton.dataset.precio;

        // Llamamos a la función para agregar al carrito
        agregarAlCarrito(nombre, precio);
    });
});

function updateBadge() {
    const badge = document.querySelector('#badge');
    badge.textContent = cantidadItems;
    
}

function eliminarDelCarrito(li, precio) {
    const listaCarrito = document.querySelector('#lista-carrito');
    
    listaCarrito.removeChild(li);
    
    cantidadItems--;
    
    totalAcumulado -= parseFloat(precio);
    
    updateTotal(); 
    updateBadge();
}

// 4. Crear la función que agregará el producto al carrito
function agregarAlCarrito(nombre, precio) {
    const listaCarrito = document.querySelector('#lista-carrito');

    // Crear el elemento <li> usando createElement
    const li = document.createElement('li');
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    // Insertar la estructura interna: Nombre, Precio y el botón "5" para eliminar
    li.innerHTML = `${nombre} - $${precio} <button class="btn btn-sm btn-danger btn-eliminar">X</button>`;
    
    listaCarrito.appendChild(li);
    totalAcumulado += parseFloat(precio);
    updateTotal(totalAcumulado);

    cantidadItems++;
    updateBadge();

    const btnEliminar = li.querySelector('.btn-eliminar');
    btnEliminar.addEventListener('click', () => {
        eliminarDelCarrito(li,precio);

    });
    document.querySelector('#msg-vacio').style.display = 'none';

}

function updateTotal(precio) {
    const total = document.querySelector('#total');
    total.textContent = `Total: $${totalAcumulado}`;

}

document.querySelector('#btn-vaciar').addEventListener('click', vaciarCarrito);

function vaciarCarrito() {
    const listaCarrito = document.querySelector('#lista-carrito');
    
    listaCarrito.querySelectorAll('li:not(#msg-vacio)').forEach(li => li.remove());

    cantidadItems = 0;
    totalAcumulado = 0;

    document.querySelector('#msg-vacio').style.display = 'block';
    updateBadge();
    updateTotal();
}




