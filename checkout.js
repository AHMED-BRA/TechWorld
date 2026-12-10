import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const product = JSON.parse(
    localStorage.getItem("selectedProduct")
);

if (!product) {
    alert("No product selected!");
    window.location.href = "index.html";
} else {

    const productPrice = Number(product.price);

    if (!Number.isFinite(productPrice) || productPrice <= 0) {
        alert("Invalid product price!");
        window.location.href = "index.html";
    } else {

        // PRODUCT IMAGE
        const image = document.getElementById("productImage");

        image.src = product.image || product.imageUrl || product.img || "";
        image.alt = product.name || "Product";

        document.getElementById("productName").textContent =
            product.name;

        document.getElementById("productPrice").textContent =
            "Rs. " + productPrice.toLocaleString("en-PK");

        // QUANTITY
        let quantity = 1;

        const quantityDisplay = document.getElementById("quantity");
        const totalPrice = document.getElementById("totalPrice");

        function updateTotal() {
            quantityDisplay.textContent = quantity;

            totalPrice.textContent =
                "Total: Rs. " +
                (productPrice * quantity).toLocaleString("en-PK");
        }

        document.getElementById("increase").addEventListener("click", () => {
            quantity++;
            updateTotal();
        });

        document.getElementById("decrease").addEventListener("click", () => {
            if (quantity > 1) {
                quantity--;
                updateTotal();
            }
        });

        updateTotal();

        // PLACE ORDER
        const form = document.getElementById("orderForm");
        const submitButton = form.querySelector('[type="submit"]');

        form.addEventListener("submit", async function(event) {

            event.preventDefault();

            if (!form.reportValidity()) {
                return;
            }

            submitButton.disabled = true;
            submitButton.textContent = "Processing...";

            try {

                const order = {
                    product: String(product.name),
                    price: productPrice,
                    quantity: quantity,
                    total: productPrice * quantity,

                    firstName: document.getElementById("firstName").value.trim(),
                    lastName: document.getElementById("lastName").value.trim(),
                    email: document.getElementById("email").value.trim(),
                    phone: document.getElementById("phone").value.trim(),
                    address: document.getElementById("address").value.trim(),
                    city: document.getElementById("city").value.trim(),
                    province: document.getElementById("province").value.trim(),

                    payment: "Cash on Delivery",
                    status: "Pending",
                    createdAt: serverTimestamp()
                };

                // SAVE ORDER IN FIRESTORE
                const docRef = await addDoc(
                    collection(db, "orders"),
                    order
                );

                // LOCAL COPY FOR SUCCESS PAGE
                const localOrder = {
                    ...order,
                    id: docRef.id,
                    createdAt: new Date().toLocaleString("en-PK")
                };

                localStorage.setItem(
                    "latestOrder",
                    JSON.stringify(localOrder)
                );

                alert("Your order has been placed successfully!");

                window.location.href = "success.html";

            } catch (error) {

                console.error("Order Error:", error);

                alert(
                    "Order could not be placed: " + error.message
                );

                submitButton.disabled = false;
                submitButton.textContent = "Place Order";
            }
        });
    }
}