// ==========================================
// MiniShop - Frontend Dinámico
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // 1. Botón Mostrar/Ocultar productos
  // ==========================================
  const btnToggle = document.createElement("button");
  btnToggle.textContent = "Mostrar / Ocultar productos";
  btnToggle.className = "btn-accion";

  const productosDiv = document.querySelector(".productos");

  btnToggle.addEventListener("click", () => {
    productosDiv.style.display =
      productosDiv.style.display === "none" ? "flex" : "none";
  });

  document.body.prepend(btnToggle);

  // ==========================================
  // 2. Buscador dinámico de productos
  // ==========================================
  const inputBuscar = document.createElement("input");
  inputBuscar.placeholder = "Buscar producto...";
  inputBuscar.className = "input-buscar";

  const productos = document.querySelectorAll(".producto");

  inputBuscar.addEventListener("input", () => {
    const texto = inputBuscar.value.toLowerCase();

    productos.forEach(prod => {
      const nombre = prod.querySelector("h3").textContent.toLowerCase();
      prod.style.display = nombre.includes(texto) ? "block" : "none";
    });
  });

  document.body.prepend(inputBuscar);

  // ==========================================
  // 3. Animación hover en productos
  // ==========================================
  productos.forEach(prod => {
    prod.style.transition = "transform 0.3s";

    prod.addEventListener("mouseover", () => {
      prod.style.transform = "scale(1.05)";
    });

    prod.addEventListener("mouseout", () => {
      prod.style.transform = "scale(1)";
    });
  });

  // ==========================================
  // 4. Modo oscuro
  // ==========================================
  const btnDark = document.createElement("button");
  btnDark.textContent = "Modo oscuro";
  btnDark.className = "btn-accion";

  btnDark.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });

  document.body.prepend(btnDark);

  // ==========================================
  // 5. Filtro: mostrar solo productos disponibles
  // ==========================================
  const btnDisponibles = document.createElement("button");
  btnDisponibles.textContent = "Mostrar solo disponibles";
  btnDisponibles.className = "btn-accion";

  btnDisponibles.addEventListener("click", () => {
    productos.forEach(prod => {
      const disponible = prod.querySelector(".stock");
      prod.style.display = disponible ? "block" : "none";
    });
  });

  document.body.prepend(btnDisponibles);

  // ==========================================
  // 6. Filtro: mostrar todos los productos
  // ==========================================
  const btnTodos = document.createElement("button");
  btnTodos.textContent = "Mostrar todos";
  btnTodos.className = "btn-accion";

  btnTodos.addEventListener("click", () => {
    productos.forEach(prod => {
      prod.style.display = "block";
    });
  });

  document.body.prepend(btnTodos);

  // ==========================================
  // 7. (Opcional) Cargar productos vía AJAX
  // ==========================================
  // Si luego quieres usar fetch desde el backend:
  //
  // async function cargarProductos() {
  //   const res = await fetch("/api/productos");
  //   const lista = await res.json();
  //
  //   productosDiv.innerHTML = "";
  //
  //   lista.forEach(p => {
  //     productosDiv.innerHTML += `
  //       <div class="producto">
  //         <img src="${p.imagen}">
  //         <h3>${p.nombre}</h3>
  //         <p>Precio: $${p.precio}</p>
  //         <span class="${p.disponible ? "stock" : "agotado"}">
  //           ${p.disponible ? "En stock" : "Agotado"}
  //         </span>
  //       </div>
  //     `;
  //   });
  // }
  //
  // cargarProductos();

});

