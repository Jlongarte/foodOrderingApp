import foods from "./data.js";

const first = document.querySelector(".first");
const second = document.querySelector(".second");
const none = document.querySelector(".none");
const modalEl = document.querySelector(".modal");
const modalCloseBtn = modalEl.querySelector(".modal-close");
const payBtn = document.querySelector(".pay");
const third = document.querySelector(".third");

let cart = [];

function toNumber(v) {
  if (typeof v === "number" && !isNaN(v)) return v;
  if (typeof v === "string") {
    const cleaned = v.replace(/[^0-9.,-]+/g, "").trim();
    const normalized = cleaned.replace(/,/, ".");
    const n = parseFloat(normalized);
    return Number.isFinite(n) ? n : 0;
  }
  if (v && typeof v === "object") {
    return toNumber(v.price ?? v.amount ?? 0);
  }
  return 0;
}

first.innerHTML = "";
foods.forEach((food, idx) => {
  const priceNum = toNumber(food.price);
  first.innerHTML += `
    <section class="inner-first">
      <div class="details">
        <img src="${food.image}" alt="${food.name}" width="80" height="80">
        <div class="info">
          <h3>${food.name}</h3>
          <p>Ingredientes: ${food.ingredients.join(", ")}</p>
          <span>$${priceNum.toFixed(2)}</span>
        </div>
      </div>
      <button class="add" data-index="${idx}">+</button>
    </section>
  `;
});

const cartItemsContainer = document.createElement("div");
cartItemsContainer.className = "cart-items";
second.appendChild(cartItemsContainer);

const totalDiv = document.createElement("div");
totalDiv.className = "total";
second.appendChild(totalDiv);

function updateTotalUI() {
  const total = cart.reduce((acc, it) => acc + toNumber(it.price), 0);
  totalDiv.innerHTML = `
    <hr>
    <p><strong>Total Price: $${total.toFixed(2)}</strong></p>
  `;
  if (total > 0) {
    if (!totalDiv.querySelector(".order")) {
      const orderBtn = document.createElement("button");
      orderBtn.className = "order";
      orderBtn.textContent = "COMPLETE ORDER";
      orderBtn.addEventListener("click", () => {
        modalEl.setAttribute("aria-hidden", "false");
      });
      totalDiv.appendChild(orderBtn);
    }
  } else {
    const btn = totalDiv.querySelector(".order");
    if (btn) btn.remove();
  }
}

const buttons = document.querySelectorAll(".add");
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    none.style.display = "block";
    const idx = Number(btn.dataset.index);
    const food = foods[idx];
    cart.push({ ...food, price: toNumber(food.price) });
    const item = document.createElement("div");
    item.classList.add("info-cart");
    item.innerHTML = `
      <h3>${food.name}</h3>
      <span>$${toNumber(food.price).toFixed(2)}</span>
    `;
    cartItemsContainer.appendChild(item);
    updateTotalUI();
  });
});

modalCloseBtn.addEventListener("click", () => {
  modalEl.setAttribute("aria-hidden", "true");
});

payBtn.addEventListener("click", (e) => {
  e.preventDefault();
  modalEl.setAttribute("aria-hidden", "true");
  third.style.display = "block";
  cart = [];
  cartItemsContainer.innerHTML = "";
  totalDiv.innerHTML = "";
  second.style.display = "none";
});
