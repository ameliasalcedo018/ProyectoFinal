const contadorCarrito = document.getElementById('contador-carrito');
const botonesAgregar = document.querySelectorAll('.agregar-carrito');
const botonCarrito = document.querySelector('a[href="#"]');
const panelCarrito = document.getElementById('panel-carrito');
const cerrarCarrito = document.getElementById('cerrar-carrito');
const listaCarrito = document.getElementById('lista-carrito');
const totalElemento = document.getElementById('total');
const botonVaciar = document.querySelector('.boton-vaciar');

let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

actualizarContador();
actualizarVistaCarrito();

// Agregar productos
botonesAgregar.forEach(boton => {
    boton.addEventListener('click', () => {
        const nombre = boton.dataset.nombre;
        const precio = parseFloat(boton.dataset.precio);

        const productoExistente = carrito.find(item => item.nombre === nombre);
        
        if(productoExistente){
            productoExistente.cantidad++;
        }else{
            carrito.push({
                nombre: nombre,
                precio: precio,
                cantidad: 1
            });
        }

        guardarCarrito();
        actualizarContador();
        actualizarVistaCarrito();
        alert(`${nombre} agregado al carrito `);
    });
});

// Guardar en localStorage
function guardarCarrito(){
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Actualizar contador del mennu
function actualizarContador(){
    const totalProductos = carrito.reduce((suma, item) => suma + item.cantidad, 0);
    if(contadorCarrito){
        contadorCarrito.textContent = totalProductos;
    }
}

// Vacia el carrito
if (botonVaciar) {
    botonVaciar.addEventListener('click', () => {
        if (confirm('¿Seguro que quieres borrar todos los productos?')) {
            carrito = [];
            guardarCarrito();
            actualizarContador();
            actualizarVistaCarrito();
            alert('Carrito vaciado');
        }
    });
}

if(botonCarrito){
    botonCarrito.addEventListener('click', (e) => {
        e.preventDefault();
        panelCarrito.classList.toggle('activo');
    });
}
if(cerrarCarrito){
    cerrarCarrito.addEventListener('click', () => {
        panelCarrito.classList.remove('activo');
    });
}

function actualizarVistaCarrito(){
    if(!listaCarrito || !totalElemento) return;

    listaCarrito.innerHTML = '';
    let totalPagar = 0;

    carrito.forEach(item => {
        totalPagar += item.precio * item.cantidad;

        const fila = document.createElement('div');
        fila.className = 'item-carrito';
        fila.innerHTML = `
            <div>
                <strong>${item.nombre}</strong>
                <br>
                Cantidad: ${item.cantidad} | $${(item.precio * item.cantidad).toFixed(2)}
            </div>
        `;
        listaCarrito.appendChild(fila);
    });

    totalElemento.textContent = totalPagar.toFixed(2);
}

// Función para enviar el formulario
function enviarFormulario(e) {
    e.preventDefault(); // Evita que se recargue la página

    const nombre = document.getElementById('nombre').value;
    alert(`¡Gracias ${nombre}! Tu solicitud ha sido enviada correctamente ✅`);
    
    // Limpia los campos automáticamente
    e.target.reset();
}