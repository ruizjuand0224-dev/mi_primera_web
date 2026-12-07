// DATOS DEL MENÚ - Aquí puedes cambiar platos, precios y fotos
const menu = [
  { id: 1, nombre: "Mojarra Frita", categoria: "platos", precio: 28000, desc: "Mojarra, patacón, arroz y ensalada", img: "https://images.unsplash.com/photo-1535140728325-a4d3707eee61?q=80&w=800&auto=format&fit=crop" },
  { id: 2, nombre: "Sancocho de Gallina", categoria: "platos", precio: 22000, desc: "El clásico de Girardot, bien caliente", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop" },
  { id: 3, nombre: "Bandeja Paisa", categoria: "platos", precio: 26000, desc: "Frijoles, arroz, carne, huevo y chicharrón", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop" },
  { id: 4, nombre: "Limonada de Coco", categoria: "bebidas", precio: 9000, desc: "Fresca y cremosa, perfecta para el calor", img: "https://images.unsplash.com/photo-1553787499-6f9133860278?q=80&w=800&auto=format&fit=crop" },
  { id: 5, nombre: "Jugo de Maracuyá", categoria: "bebidas", precio: 7000, desc: "Natural, sin azúcar añadida", img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=800&auto=format&fit=crop" },
  { id: 6, nombre: "Flan de Caramelo", categoria: "postres", precio: 8000, desc: "Suave, dulce y casero", img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=800&auto=format&fit=crop" },
];

let carrito = [];
const grid = document.getElementById('grid-menu');
const contadorEl = document.getElementById('contador');
const listaEl = document.getElementById('lista-carrito');
const totalEl = document.getElementById('total');

// 1. Mostrar platos según filtro
function mostrarMenu(categoria = 'todos') {
  grid.innerHTML = '';
  const filtrados = categoria === 'todos' ? menu : menu.filter(p => p.categoria === categoria);

  filtrados.forEach(plato => {
    const card = document.createElement('div');
    card.className = 'plato';
    card.innerHTML = `
      <img src="${plato.img}" alt="${plato.nombre}">
      <div class="plato-info">
        <h3>${plato.nombre}</h3>
        <p>${plato.desc}</p>
        <p class="precio">$${plato.precio.toLocaleString()}</p>
        <button class="btn-principal" onclick="agregarAlCarrito(${plato.id})">Agregar 🛒</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// 2. Filtros
document.querySelectorAll('.filtro').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filtro').forEach(b => b.classList.remove('activo'));
    btn.classList.add('activo');
    mostrarMenu(btn.dataset.categoria);
  });
});

// 3. Carrito
function agregarAlCarrito(id) {
  const plato = menu.find(p => p.id === id);
  carrito.push(plato);
  actualizarCarrito();
  alert(`${plato.nombre} agregado al carrito ✅`);
}

function actualizarCarrito() {
  contadorEl.textContent = carrito.length;
  listaEl.innerHTML = '';
  let total = 0;
  carrito.forEach(p => {
    total += p.precio;
    const li = document.createElement('li');
    li.textContent = `${p.nombre} - $${p.precio.toLocaleString()}`;
    listaEl.appendChild(li);
  });
  totalEl.textContent = total.toLocaleString();
}

// Mostrar / ocultar carrito
document.getElementById('btn-carrito').addEventListener('click', () => {
  document.getElementById('carrito').classList.toggle('oculto');
  document.getElementById('carrito').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('vaciar').addEventListener('click', () => {
  carrito = [];
  actualizarCarrito();
});

// 4. Pedido por WhatsApp
document.getElementById('pedir').addEventListener('click', () => {
  if (carrito.length === 0) return alert('Tu carrito está vacío');
  let mensaje = 'Hola! Quiero pedir:%0A';
  carrito.forEach(p => mensaje += `- ${p.nombre} $${p.precio}%0A`);
  mensaje += `Total: $${totalEl.textContent}`;
  window.open(`https://wa.me/573000000000?text=${mensaje}`, '_blank');
});

// 5. Reserva
document.getElementById('form-reserva').addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value;
  const fecha = document.getElementById('fecha').value;
  const personas = document.getElementById('personas').value;
  document.getElementById('mensaje-reserva').textContent =
    `¡Listo ${nombre}! Tu mesa para ${personas} personas el ${fecha} quedó reservada 🎉`;
  e.target.reset();
});

// Inicio
mostrarMenu();
