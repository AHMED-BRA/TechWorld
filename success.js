const order = JSON.parse(localStorage.getItem("latestOrder"));

const orderDetails = document.getElementById("orderDetails");

if (order) {

    orderDetails.innerHTML = `
        <h3>Order Details</h3>
        <p><strong>Product:</strong> ${order.product}</p>
        <p><strong>Price:</strong> Rs. ${Number(order.price).toLocaleString("en-PK")}</p>
        <p><strong>Quantity:</strong> ${order.quantity}</p>
        <p><strong>Total:</strong> Rs. ${Number(order.total).toLocaleString("en-PK")}</p>
        <p><strong>Payment:</strong> ${order.payment}</p>
        <p><strong>Name:</strong> ${order.firstName} ${order.lastName}</p>
    `;

    const message = `
New TechWorld Order!

Product: ${order.product}
Price: Rs. ${order.price}
Quantity: ${order.quantity}
Total: Rs. ${order.total}

Customer: ${order.firstName} ${order.lastName}
Phone: ${order.phone}
Address: ${order.address}
City: ${order.city}
Province: ${order.province}
Payment: ${order.payment}
`;

    const whatsappButton = document.createElement("button");

    whatsappButton.textContent = "Send Order on WhatsApp";

    whatsappButton.onclick = function () {

        const YOUR_NUMBER = "+923448692360";

        const whatsappURL =
            "https://wa.me/" + YOUR_NUMBER +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");
    };

    orderDetails.appendChild(whatsappButton);

} else {

    orderDetails.textContent = "No order found.";

}