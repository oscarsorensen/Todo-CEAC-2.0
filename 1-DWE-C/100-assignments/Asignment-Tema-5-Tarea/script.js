const catalog = document.querySelector("#catalog");
const cartCount = document.querySelector("#cart-count");
const cartList = document.querySelector("#cart-list");
const cartTotal = document.querySelector("#cart-total");

const cart = [];

function formatEuros(amount) {
    return amount.toFixed(2) + " €";
}

function createButton(text, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.dataset.action = action;
    return button;
}

function renderCart() {
    cartList.innerHTML = "";
    let units = 0;
    let total = 0;

    for (const item of cart) {
        const subtotal = item.price * item.quantity;
        units += item.quantity;
        total += subtotal;

        const li = document.createElement("li");
        li.dataset.id = item.id;

        const info = document.createElement("span");
        info.textContent = item.name + " x " + item.quantity + " = " + formatEuros(subtotal);

        li.append(
            info,
            createButton("+", "increase"),
            createButton("−", "decrease"),
            createButton("Remove", "remove")
        );
        cartList.append(li);
    }

    cartCount.textContent = units;
    cartTotal.textContent = formatEuros(total);
}

function addToCart(product) {
    const id = product.dataset.id;
    const existing = cart.find((item) => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: id,
            name: product.querySelector("h3").textContent,
            price: Number(product.dataset.price),
            quantity: 1,
        });
    }

    renderCart();
}

catalog.addEventListener("click", (event) => {
    const button = event.target.closest(".add-btn");
    if (!button) return;

    addToCart(button.closest(".product"));
});

cartList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const id = button.closest("li").dataset.id;
    const index = cart.findIndex((item) => item.id === id);
    const item = cart[index];

    if (button.dataset.action === "increase") {
        item.quantity++;
    } else if (button.dataset.action === "decrease") {
        item.quantity--;
    }

    if (button.dataset.action === "remove" || item.quantity === 0) {
        cart.splice(index, 1);
    }

    renderCart();
});
