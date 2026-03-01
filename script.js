const menu = [
  // 🥖 ENTRANTES
  { name: "Bruschetta Clásica", category: "Entrantes", price: "5€", description: "Pan tostado con tomate fresco, albahaca y aceite de oliva" },
  { name: "Nachos Supreme", category: "Entrantes", price: "6€", description: "Nachos con guacamole, cheddar fundido y pico de gallo" },
  { name: "Patatas Supreme", category: "Entrantes", price: "6€", description: "Patatas con queso fundido, bacon y un toque de crema" },

  // 🍔 HAMBURGUESAS
  { name: "Burger Clásica", category: "Hamburguesas", price: "9€", description: "Carne 100% vacuno, lechuga, tomate y queso cheddar" },
  { name: "Truffle Burger", category: "Hamburguesas", price: "11€", description: "Carne premium con queso brie y mayonesa de trufa" },
  { name: "Spicy Burger", category: "Hamburguesas", price: "10€", description: "Carne vacuno, jalapeños, cheddar y salsa picante" },

  // 🍕 PIZZAS
  { name: "Margherita", category: "Pizzas", price: "7€", description: "Tomate, mozzarella fresca y albahaca" },
  { name: "Pepperoni", category: "Pizzas", price: "8€", description: "Tomate, mozzarella y pepperoni crujiente" },
  { name: "Pizza Trufada", category: "Pizzas", price: "9€", description: "Mozzarella, champiñones y aceite de trufa" },

  // 🍝 PASTAS
  { name: "Carbonara", category: "Pastas", price: "8€", description: "Pasta cremosa con panceta y parmesano" },
  { name: "Bolognesa", category: "Pastas", price: "9€", description: "Salsa tradicional de carne y tomate" },
  { name: "Pesto Genovés", category: "Pastas", price: "8€", description: "Salsa de albahaca fresca, piñones y parmesano" },

  // 🍰 POSTRES
  { name: "Tiramisú", category: "Postres", price: "4€", description: "Clásico italiano con café y cacao" },
  { name: "Cheesecake", category: "Postres", price: "5€", description: "Tarta cremosa con coulis de frutos rojos" },
  { name: "Coulant de Chocolate", category: "Postres", price: "5€", description: "Bizcocho caliente con interior fundido" },

  // 🥤 BEBIDAS
  { name: "Limonada Casera", category: "Bebidas", price: "2.5€", description: "Refrescante limonada natural con menta" },
  { name: "Té Helado", category: "Bebidas", price: "2€", description: "Té negro frío con un toque de limón" },
  { name: "Cerveza Artesanal", category: "Bebidas", price: "3.5€", description: "Cerveza local con cuerpo suave" },
  { name: "Refresco", category: "Bebidas", price: "2€", description: "Coca Cola, Fanta o Sprite" },

  // 🍷 VINOS
  { name: "Vino Tinto Rioja", category: "Vinos", price: "4€", description: "Copa de vino tinto con cuerpo y notas frutales" },
  { name: "Vino Blanco Rueda", category: "Vinos", price: "4€", description: "Copa de vino blanco fresco y afrutado" },
  { name: "Cava Brut", category: "Vinos", price: "5€", description: "Copa de cava espumoso para brindar" }
];

const container = document.getElementById("menu-container");

// Obtener categorías únicas
const categories = [...new Set(menu.map(item => item.category))];

// ➤  Crear sticky nav
const nav = document.createElement("div");
nav.id = "category-nav";
const main = document.querySelector("main");
main.insertBefore(nav, container);

categories.forEach(category => {
  const link = document.createElement("a");
  link.href = `#${category.toLowerCase().replace(/\s+/g, "-")}`;
  link.textContent = category;
  link.classList.add("category-link");
  nav.appendChild(link);
});

function createAccordion() {
  categories.forEach(category => {
    // Crear sección
    const section = document.createElement("div");
    section.classList.add("accordion-section");

    // ➤ Asignar ID para el sticky nav
    section.id = category.toLowerCase().replace(/\s+/g, "-");

    // Crear título
    const header = document.createElement("div");
    header.classList.add("accordion-header");
    header.textContent = category;

    // Crear contenedor de platos
    const content = document.createElement("div");
    content.classList.add("accordion-content");

    // Filtrar platos por categoría
    const filteredItems = menu.filter(item => item.category === category);

    filteredItems.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("menu-item");

      card.innerHTML = `
        <div class="menu-header">
            <h2>${item.name}</h2>
            <strong>${item.price}</strong>
        </div>
        <p>${item.description}</p>
      `;

      content.appendChild(card);
    });

    // Evento para desplegar
    header.addEventListener("click", () => {
      document.querySelectorAll(".accordion-content").forEach(el => {
        if (el !== content) {
            el.style.maxHeight = null;
            el.classList.remove("open");
        } 
      });

      if (content.style.maxHeight) {
        content.style.maxHeight = null;
        content.classList.remove("open");
      } else {
        content.style.maxHeight = content.scrollHeight + "px";
        content.classList.add("open");
      }
    });

    section.appendChild(header);
    section.appendChild(content);
    container.appendChild(section);
  });
}

createAccordion();

// ➤ Código para que los links del sticky nav funcionen
document.querySelectorAll(".category-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault(); // Evitar salto instantáneo

    const id = link.getAttribute("href").slice(1);
    const section = document.getElementById(id);

    if (section) {
      const navHeight = document.getElementById("category-nav").offsetHeight;
      const header = section.querySelector(".accordion-header");
      const headerTop = header.getBoundingClientRect().top + window.pageYOffset;

      // Scroll suave hasta la sección
      window.scrollTo({
        top: headerTop - navHeight - 10,
        behavior: "smooth"
      });

      // Animación para destacar la sección
      header.classList.add("highlight");
      setTimeout(() => {
        header.classList.remove("highlight");
      }, 1000); // dura 1 segundo
    }
  });
});

const headerHeight = document.querySelector("header").offsetHeight;
const stickyNav = document.getElementById("category-nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > headerHeight) {
    stickyNav.classList.add("visible");
  } else {
    stickyNav.classList.remove("visible");
  }
});