const catalog = document.querySelector("#catalog");
const cartCount = document.querySelector("#cart-count");
const cartList = document.querySelector("#cart-list");
const cartTotal = document.querySelector("#cart-total");
const orderForm = document.querySelector("#order-form");
const shippingCost = document.querySelector("#shipping-cost");
const orderTotal = document.querySelector("#order-total");
const orderSummary = document.querySelector("#order-summary");
const notesCount = document.querySelector("#notes-count");
const conditions = document.querySelector("#conditions");
const payButton = document.querySelector("#pay-btn");

const SHIPPING_COSTS = {
    standard: 3.95,
    express: 7.95,
    pickup: 0,
};

const cart = [];

function formatEuros(amount) {
    return amount.toFixed(2) + " €";
}

function onlyDigits(value) {
    return value.replace(/\D/g, "");
}

function lineText(item) {
    return item.name + " x " + item.quantity + " = " + formatEuros(item.price * item.quantity);
}

function getCartTotal() {
    let total = 0;
    for (const item of cart) {
        total += item.price * item.quantity;
    }
    return total;
}

function getCheckedShipping() {
    return orderForm.querySelector('input[name="shipping"]:checked');
}

function getShippingCost() {
    const checked = getCheckedShipping();
    return checked ? SHIPPING_COSTS[checked.value] : 0;
}

function updateOrderTotals() {
    const shipping = getShippingCost();
    shippingCost.textContent = formatEuros(shipping);
    orderTotal.textContent = formatEuros(getCartTotal() + shipping);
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

    for (const item of cart) {
        units += item.quantity;

        const li = document.createElement("li");
        li.dataset.id = item.id;

        const info = document.createElement("span");
        info.textContent = lineText(item);

        li.append(
            info,
            createButton("+", "increase"),
            createButton("−", "decrease"),
            createButton("Remove", "remove")
        );
        cartList.append(li);
    }

    cartCount.textContent = units;
    cartTotal.textContent = formatEuros(getCartTotal());
    updateOrderTotals();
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

orderForm.addEventListener("change", (event) => {
    if (event.target.name === "shipping") {
        updateOrderTotals();
    }
});

orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(orderForm);
    const province = orderForm.province;
    const checked = getCheckedShipping();
    const shippingName = checked
        ? orderForm.querySelector('label[for="' + checked.id + '"]').textContent
        : "None";
    const shipping = getShippingCost();

    orderSummary.innerHTML = "";

    const title = document.createElement("h3");
    title.textContent = "Order summary";

    const details = [
        "Name: " + data.get("name"),
        "Address: " + data.get("address") + ", " + data.get("postalCode"),
        "Province: " + province.options[province.selectedIndex].text,
        "Shipping: " + shippingName,
    ];

    orderSummary.append(title);
    for (const text of details) {
        const p = document.createElement("p");
        p.textContent = text;
        orderSummary.append(p);
    }

    const lines = document.createElement("ul");
    for (const item of cart) {
        const li = document.createElement("li");
        li.textContent = lineText(item);
        lines.append(li);
    }

    const shippingLine = document.createElement("p");
    shippingLine.textContent = "Shipping cost: " + formatEuros(shipping);

    const totalLine = document.createElement("p");
    totalLine.textContent = "Total: " + formatEuros(getCartTotal() + shipping);

    orderSummary.append(lines, shippingLine, totalLine);
});

orderForm.addEventListener("input", (event) => {
    const field = event.target;

    if (field.name === "cardNumber") {
        const digits = onlyDigits(field.value).slice(0, 16);
        field.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
    } else if (field.name === "expiry") {
        const digits = onlyDigits(field.value).slice(0, 4);
        const deleting = event.inputType === "deleteContentBackward";
        if (digits.length > 2 || (digits.length === 2 && !deleting)) {
            field.value = digits.slice(0, 2) + "/" + digits.slice(2);
        } else {
            field.value = digits;
        }
    } else if (field.name === "cvv" || field.name === "mobile") {
        field.value = onlyDigits(field.value);
    } else if (field.name === "notes") {
        notesCount.textContent = field.value.length;
    }
});

payButton.disabled = !conditions.checked;

conditions.addEventListener("change", () => {
    payButton.disabled = !conditions.checked;
});
