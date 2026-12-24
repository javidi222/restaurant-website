
const foods = [
    {
        name: "Veg Spring Rolls",
        category: "Starters",
        price: 120,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500"
    },
    {
        name: "Chicken Wings",
        category: "Starters",
        price: 180,
        image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500"
    },
    {
        name: "Chicken Biryani",
        category: "Main Course",
        price: 250,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
        name: "Paneer Curry",
        category: "Main Course",
        price: 200,
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
        name: "Chocolate Cake",
        category: "Desserts",
        price: 100,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        name: "Ice Cream",
        category: "Desserts",
        price: 80,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    },
    {
        name: "Fresh Juice",
        category: "Drinks",
        price: 70,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    },
    {
        name: "Cold Coffee",
        category: "Drinks",
        price: 90,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    }
];

let cart = [];

function displayFoods(category) {
    const container = document.getElementById("food-container");

    container.innerHTML = "";

    const filteredFoods = category === "All"
        ? foods
        : foods.filter(food => food.category === category);

    filteredFoods.forEach(food => {
        const card = document.createElement("div");
        card.className = "food-card";

        const image = document.createElement("img");
        image.src = food.image;
        image.alt = food.name;

        const name = document.createElement("h3");
        name.textContent = food.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + food.price;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";

        button.addEventListener("click", function() {
            addToCart(food);
        });

        card.append(image, name, price, button);
        container.appendChild(card);
    });
}

function filterMenu(category) {
    displayFoods(category);
}

function addToCart(food) {
    cart.push(food);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const countElement = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((food, index) => {
        total += food.price;

        const item = document.createElement("p");
        item.textContent = food.name + " - ₹" + food.price;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {
            cart.splice(index, 1);
            updateCart();
        });

        item.appendChild(removeButton);
        cartItems.appendChild(item);
    });

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    totalElement.textContent = total;
    countElement.textContent = cart.length;
}

function clearCart() {
    cart = [];
    updateCart();
}

displayFoods("All");
