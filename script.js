const foods = [
    {
        name: "Veg Biryani",
        price: "₹50",
        image: "https://via.placeholder.com/250",
    },
    {
        name: "Chicken Fried Rice",
        price: "₹80",
        image: "https://via.placeholder.com/250",
    },
    {
        name: "Paneer Curry",
        price: "₹60",
        image: "https://via.placeholder.com/250",
    }
];

const phoneNumber = "91XXXXXXXXXXX"; // Replace with your WhatsApp number

const container = document.getElementById("food-list");

foods.forEach(food => {
    const message = `Hello, I want to order ${food.name} for ${food.price}`;
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <img src="${food.image}" alt="${food.name}">
        <h3>${food.name}</h3>
        <p>${food.price}</p>
        <button onclick="window.open('${whatsappLink}')">
            Order on WhatsApp
        </button>
    `;

    container.appendChild(card);
});
