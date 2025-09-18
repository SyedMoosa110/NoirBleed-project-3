// Load cart data from sessionStorage
let checkoutCart = [];

document.addEventListener("DOMContentLoaded", () => {
  // Get cart data
  const cartData = sessionStorage.getItem("checkoutCart");
  if (cartData) {
    checkoutCart = JSON.parse(cartData);
  }

  // If no cart data, redirect to shop
  if (checkoutCart.length === 0) {
    alert("Your cart is empty. Redirecting to shop.");
    window.location.href = "index.html";
    return;
  }

  renderOrderSummary();
  setupEventListeners();
});

function renderOrderSummary() {
  const orderItems = document.getElementById("orderItems");
  const subtotal = document.getElementById("subtotal");
  const taxAmount = document.getElementById("taxAmount");
  const finalTotal = document.getElementById("finalTotal");

  // Render items
  orderItems.innerHTML = checkoutCart
    .map(
      (item) => `
          <div class="order-item">
              <div>
                  <div style="font-weight: bold;">${item.name}</div>
                  <div style="color: #666; font-size: 0.9rem;">Qty: ${
                    item.quantity
                  } × $${item.price}</div>
              </div>
              <span style="color: #ff0040; font-weight: bold;">$${(
                item.price * item.quantity
              ).toFixed(2)}</span>
          </div>
      `
    )
    .join("");

  // Calculate totals
  const subtotalAmount = checkoutCart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotalAmount * 0.085; // 8.5% tax

  subtotal.textContent = `$${subtotalAmount.toFixed(2)}`;
  taxAmount.textContent = `$${tax.toFixed(2)}`;

  updateTotals();
}

function updateTotals() {
  const subtotalAmount = checkoutCart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotalAmount * 0.085;
  let shipping = 0;

  // Get selected shipping option
  const shippingOption = document.querySelector(
    'input[name="shipping"]:checked'
  );
  if (shippingOption) {
    switch (shippingOption.value) {
      case "express":
        shipping = 9.99;
        break;
      case "overnight":
        shipping = 24.99;
        break;
      default:
        shipping = 0;
    }
  }

  const total = subtotalAmount + tax + shipping;

  const shippingCostEl = document.getElementById("shippingCost");
  const finalTotalEl = document.getElementById("finalTotal");

  if (shippingCostEl) {
    shippingCostEl.textContent =
      shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`;
  }
  if (finalTotalEl) {
    finalTotalEl.textContent = `$${total.toFixed(2)}`;
  }
}

function setupEventListeners() {
  // Payment method change
  const paymentMethodSelect = document.getElementById("paymentMethod");
  if (paymentMethodSelect) {
    paymentMethodSelect.addEventListener("change", (e) => {
      const cardFields = document.getElementById("cardFields");
      const cardNumber = document.getElementById("cardNumber");
      const cardName = document.getElementById("cardName");
      const expiryDate = document.getElementById("expiryDate");
      const cvv = document.getElementById("cvv");

      if (e.target.value === "credit" || e.target.value === "debit") {
        cardFields.style.display = "block";
        // Make card fields required
        cardNumber.required = true;
        cardName.required = true;
        expiryDate.required = true;
        cvv.required = true;
      } else {
        cardFields.style.display = "none";
        // Remove required from card fields
        cardNumber.required = false;
        cardName.required = false;
        expiryDate.required = false;
        cvv.required = false;
      }
    });
  }

  // Shipping option change
  document.querySelectorAll('input[name="shipping"]').forEach((radio) => {
    radio.addEventListener("change", updateTotals);
  });

  // Card number formatting
  const cardNumberInput = document.getElementById("cardNumber");
  if (cardNumberInput) {
    cardNumberInput.addEventListener("input", (e) => {
      let value = e.target.value
        .replace(/\s/g, "")
        .replace(/[^0-9]/gi, "");
      let formattedValue = value.match(/.{1,4}/g)?.join(" ") || value;
      if (formattedValue.length > 19)
        formattedValue = formattedValue.substr(0, 19);
      e.target.value = formattedValue;
    });
  }

  // Expiry date formatting
  const expiryDateInput = document.getElementById("expiryDate");
  if (expiryDateInput) {
    expiryDateInput.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\D/g, "");
      if (value.length >= 2) {
        value = value.substring(0, 2) + "/" + value.substring(2, 4);
      }
      e.target.value = value;
    });
  }

  // CVV validation
  const cvvInput = document.getElementById("cvv");
  if (cvvInput) {
    cvvInput.addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/\D/g, "");
    });
  }

  // Form submission
  const checkoutForm = document.getElementById("checkoutForm");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      processOrder();
    });
  }
}

function processOrder() {
  // Validate form
  const form = document.getElementById("checkoutForm");
  if (!form || !form.checkValidity()) {
    if (form) form.reportValidity();
    return;
  }

  // Generate order number
  const orderNumber =
    "#NB-2025-" +
    Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, "0");
  const orderNumberEl = document.getElementById("orderNumber");
  if (orderNumberEl) {
    orderNumberEl.textContent = orderNumber;
  }

  // Set estimated delivery based on shipping
  const shippingOption = document.querySelector(
    'input[name="shipping"]:checked'
  );
  let estimatedDelivery = "5-7 business days";

  if (shippingOption) {
    switch (shippingOption.value) {
      case "express":
        estimatedDelivery = "2-3 business days";
        break;
      case "overnight":
        estimatedDelivery = "1 business day";
        break;
      default:
        estimatedDelivery = "5-7 business days";
    }
  }

  const estimatedDeliveryEl =
    document.getElementById("estimatedDelivery");
  if (estimatedDeliveryEl) {
    estimatedDeliveryEl.textContent = estimatedDelivery;
  }

  // Clear cart data
  sessionStorage.removeItem("checkoutCart");

  // Show success modal
  const modal = document.getElementById("orderSuccessModal");
  if (modal) {
    modal.style.display = "flex";
  }
}

function closeOrderModal() {
  const modal = document.getElementById("orderSuccessModal");
  if (modal) {
    modal.style.display = "none";
  }
}

// Close modal when clicking outside
const orderModal = document.getElementById("orderSuccessModal");
if (orderModal) {
  orderModal.addEventListener("click", (e) => {
    if (e.target.id === "orderSuccessModal") {
      closeOrderModal();
    }
  });
}