const cart = JSON.parse(localStorage.getItem("cart")) || [];

const itemsBox = document.getElementById("checkoutItems");
const totalBox = document.getElementById("checkoutTotal");

let total = 0;

if (cart.length === 0) {
  itemsBox.innerHTML = "<p>Your cart is empty.</p>";
} else {
  cart.forEach((item) => {
    const name = item.name || item.title;
    const qty = item.quantity || item.qty || 1;
    const lineTotal = item.price * qty;
    total += lineTotal;

    itemsBox.innerHTML += `<p>${name} × ${qty} — ₹${lineTotal.toLocaleString("en-IN")}</p>`;
  });
}

totalBox.textContent = "₹" + total.toLocaleString("en-IN");
const form = document.getElementById("checkoutForm");

form.addEventListener("submit", async function (e) {
  e.preventDefault(); // stop the page from reloading

  if (cart.length === 0) {
    alert("Your cart is empty. Add some products first.");
    return;
  }

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const city = document.getElementById("city").value.trim();
  const pincode = document.getElementById("pincode").value.trim();
  if (name.length < 2) {
    alert("Please enter your full name.");
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }
  
  if (!/^\d{10}$/.test(phone)) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }
  if (address.length < 5) {
    alert("Please enter your full street address.");
    return;
  }
  if (city.length < 2) {
    alert("Please enter your city.");
    return;
  }
  if (!/^\d{6}$/.test(pincode)) {
    alert("Please enter a valid 6-digit PIN code.");
    return;
  }

   const order = { name, email, phone, address, city, pincode, items: cart, total };

  try {
    const response = await fetch("http://localhost:3000/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });

    if (!response.ok) {
      throw new Error("Server error");
    }

        const data = await response.json();

    localStorage.setItem(
      "lastOrder",
      JSON.stringify({ orderId: data.orderId, name, items: cart, total })
    );
    localStorage.removeItem("cart");
    window.location.href = "thankyou.html";
  } catch (error) {
    alert("Could not place the order. Is the server running?");
    console.error(error);
  }
});


