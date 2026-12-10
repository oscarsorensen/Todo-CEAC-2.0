const catalog = document.querySelector("#catalog");
const cartCount = document.querySelector("#cart-count");
const cartList = document.querySelector("#cart-list");
const cartTotal = document.querySelector("#cart-total");
const orderForm = document.querySelector("#order-form");
const checkout = document.querySelector("#checkout");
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

const DNI_LETTERS = "TRWAGMYFPDXBNJZSQVHLCKE";

const REQUIRED_TEXT_FIELDS = [
    { field: "name", message: "Enter your name.", check: checkName },
    { field: "email", message: "Enter your email.", check: checkEmail },
    { field: "mobile", message: "Enter your mobile number.", check: checkMobile },
    { field: "dni", message: "Enter your DNI / ID.", check: checkDni },
    { field: "address", message: "Enter your address." },
    { field: "postalCode", message: "Enter your postal code.", check: checkPostalCode },
    { field: "cardNumber", message: "Enter your card number.", check: checkCardNumber },
    { field: "expiry", message: "Enter the expiry date.", check: checkExpiry },
    { field: "cvv", message: "Enter the CVV." },
];

const CART_KEY = "darkMatterCart";

const cart = loadCart();

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_KEY));
        if (!Array.isArray(saved)) return [];
        return saved.filter((item) =>
            item &&
            typeof item.id === "string" &&
            typeof item.name === "string" &&
            typeof item.price === "number" &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    } catch (error) {
        return [];
    }
}

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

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

function checkName(value) {
    if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]+$/.test(value)) {
        return "The name can only contain letters and spaces.";
    }
    return "";
}

function checkEmail(value) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return "Enter a valid email, for example name@example.com.";
    }
    return "";
}

function checkMobile(value) {
    if (!/^[67]\d{8}$/.test(value)) {
        return "The mobile must have 9 digits and start with 6 or 7.";
    }
    return "";
}

function checkPostalCode(value) {
    if (!/^\d{5}$/.test(value)) {
        return "The postal code must have exactly 5 digits.";
    }
    return "";
}

function checkDni(value) {
    if (!/^\d{8}[A-Za-z]$/.test(value)) {
        return "The DNI must have 8 digits and a letter.";
    }
    const number = Number(value.slice(0, 8));
    const letter = value.slice(8).toUpperCase();
    if (DNI_LETTERS[number % 23] !== letter) {
        return "The DNI letter is not correct.";
    }
    return "";
}

function checkCardNumber(value) {
    if (!/^\d{16}$/.test(value.replace(/\s/g, ""))) {
        return "The card number must have 16 digits.";
    }
    return "";
}

function checkExpiry(value) {
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
        return "The expiry date must be MM/YY with a month from 01 to 12.";
    }
    const month = Number(value.slice(0, 2));
    const year = 2000 + Number(value.slice(3));
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    if (year < now.getFullYear() || (year === now.getFullYear() && month < currentMonth)) {
        return "The card has expired.";
    }
    return "";
}

function validate() {
    const errors = [];

    for (const required of REQUIRED_TEXT_FIELDS) {
        const value = orderForm.elements[required.field].value.trim();

        if (value === "") {
            errors.push({ field: required.field, message: required.message });
        } else if (required.check) {
            const formatError = required.check(value);
            if (formatError) {
                errors.push({ field: required.field, message: formatError });
            }
        }
    }

    if (orderForm.province.value === "") {
        errors.push({ field: "province", message: "Choose a province." });
    }
    if (!getCheckedShipping()) {
        errors.push({ field: "shipping", message: "Choose a shipping type." });
    }
    if (!orderForm.conditions.checked) {
        errors.push({ field: "conditions", message: "You must accept the conditions." });
    }
    if (cart.length === 0) {
        errors.push({ field: "cart", message: "Your cart is empty." });
    }

    return errors;
}

function getErrorElement(field) {
    if (field === "cart") return cartList;
    if (field === "shipping") return orderForm.shipping[0].closest("fieldset");
    return orderForm.elements[field];
}

function showError(error) {
    const element = getErrorElement(error.field);
    element.classList.add("error");

    const message = document.createElement("span");
    message.className = "error-message";
    message.dataset.for = error.field;
    message.textContent = error.message;

    if (error.field === "conditions") {
        element.labels[0].after(message);
    } else {
        element.after(message);
    }
}

function clearError(field) {
    getErrorElement(field).classList.remove("error");
    const message = document.querySelector('.error-message[data-for="' + field + '"]');
    if (message) message.remove();
}

function clearErrorIfFixed(field) {
    const stillWrong = validate().some((error) => error.field === field);
    if (!stillWrong) clearError(field);
}

function focusError(error) {
    if (error.field === "cart") {
        catalog.querySelector(".add-btn").focus();
    } else if (error.field === "shipping") {
        orderForm.shipping[0].focus();
    } else {
        getErrorElement(error.field).focus();
    }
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
    clearErrorIfFixed("cart");
    saveCart();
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

    for (const message of document.querySelectorAll(".error-message")) {
        message.remove();
    }
    for (const element of document.querySelectorAll(".error")) {
        element.classList.remove("error");
    }

    const errors = validate();
    if (errors.length > 0) {
        orderSummary.innerHTML = "";
        for (const error of errors) {
            showError(error);
        }
        focusError(errors[0]);
        return;
    }

    const data = new FormData(orderForm);
    const province = orderForm.province;
    const checked = getCheckedShipping();
    const shippingName = checked
        ? orderForm.querySelector('label[for="' + checked.id + '"]').textContent
        : "None";
    const shipping = getShippingCost();

    orderSummary.innerHTML = "";

    const title = document.createElement("h3");
    title.textContent = "Order confirmed";

    const orderNumber = document.createElement("p");
    orderNumber.textContent = "Order number: DMB-" + Date.now();

    const details = [
        "Name: " + data.get("name"),
        "Address: " + data.get("address") + ", " + data.get("postalCode"),
        "Province: " + province.options[province.selectedIndex].text,
        "Shipping: " + shippingName,
    ];

    orderSummary.append(title, orderNumber);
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

    const thanks = document.createElement("p");
    thanks.textContent = "Thank you for shopping at Dark Matter Books! Your books are on their way.";

    const newOrderButton = document.createElement("button");
    newOrderButton.type = "button";
    newOrderButton.textContent = "New order";
    newOrderButton.addEventListener("click", () => {
        orderSummary.innerHTML = "";
        checkout.open = true;
    });

    orderSummary.append(lines, shippingLine, totalLine, thanks, newOrderButton);

    orderForm.reset();
    notesCount.textContent = 0;
    payButton.disabled = true;
    checkout.open = false;
    cart.length = 0;
    renderCart();
    orderSummary.scrollIntoView();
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

    clearErrorIfFixed(field.name);
});

payButton.disabled = !conditions.checked;

conditions.addEventListener("change", () => {
    payButton.disabled = !conditions.checked;
});

renderCart();
