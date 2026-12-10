const catalog = document.querySelector("#catalog");
const cartCount = document.querySelector("#cart-count");

const cart = [];

function updateCartCount() {
    let units = 0;
    for (const item of cart) {
        units += item.quantity;
    }
    cartCount.textContent = units;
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

    updateCartCount();
}

catalog.addEventListener("click", (event) => {
    const button = event.target.closest(".add-btn");
    if (!button) return;

    addToCart(button.closest(".product"));
});
