const products = [
  {
    id: 1,
    name: "Call of Duty",
    price: 60,
    img: "https://play-lh.googleusercontent.com/9419FhXcPmYegBxVmuNvdtZJTXszPT56aAbF6PLjNGKr_bZXa3_RKPyJ7r595bubJ-0",
  },
  {
    id: 2,
    name: "FIFA 24",
    price: 50,
    img: "https://image.api.playstation.com/vulcan/ap/rnd/202408/0817/4248a0d1a669210e5caf5174eda176c7883be2c9089fa106.png",
  },
  {
    id: 3,
    name: "Minecraft",
    price: 30,
    img: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Minecraft-creeper-face.jpg",
  },
  {
    id: 4,
    name: "GTA V",
    price: 40,
    img: "https://m.media-amazon.com/images/I/91T0XQv8gEL._AC_UF1000,1000_QL80_.jpg",
  },
];

let cart = [];

function renderProducts() {
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach((p) => {
    container.innerHTML += `
        <div class="card">
          <img src="${p.img}" />
          <h3>${p.name}</h3>
          <div class="price">$${p.price}</div>
          <button onclick="addToCart(${p.id})">Agregar</button>
        </div>
      `;
  });
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  cart.push(product);
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const totalEl = document.getElementById("total");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price;
    cartItems.innerHTML += `
        <div class="cart-item">${item.name} - $${item.price}</div>
      `;
  });

  totalEl.innerText = total;
}
function toggleCart() {
  const cartEl = document.getElementById("cart");
  cartEl.classList.toggle("open");
}

function checkout() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }

  alert("Aquí conectarás Stripe 💳");
}

renderProducts();
