import React from "react";
import pizza from "../assets/burgure.jpg";
import burgure from "../assets/pizza.jpg";
import friess from "../assets/fries.jpg";
import icee from "../assets/ice.jpg";
import juices from "../assets/juice.jpg";
import nugget from "../assets/nuggets.jpg";
import onions from "../assets/onion.jpg";
import pizzas from "../assets/pizza.jpg";
import sandwichs from "../assets/sandwich.jpg";
import shormas from "../assets/shorma.jpg";
import toca from "../assets/tocas.jpg";

const products = [
   {
  id: 1,
  category: "Pizza",
  title: "Cheese Burst Pizza",
  description: "Delicious oven-baked pizza loaded with extra cheese, fresh toppings and rich tomato sauce.",
  price: 1500,
    pic: burgure
  },
  {
     id: 2,
  category: "Fries",
  title: "Golden Crispy Fries",
  description: "Hot and crispy golden fries seasoned perfectly for a tasty snack experience.",
  price: 500,
    pic: friess
  },
  {
    category: "Nuggets",
  title: "Crispy Chicken Nuggets",
  description: "Golden fried chicken nuggets, crispy on the outside and tender on the inside, perfect for snacking.",
  price: 800,
    pic:nugget
  },
  {
      id: 4,
  category: "Onion Ring",
  title: "Crispy Onion Rings",
  description: "Golden fried onion rings, crispy on the outside and soft inside, perfect as a snack or side dish.",
  price: 350,
    pic:onions
  },
  {
   id: 5,
  category: "Tacos",
  title: "Spicy Chicken Tacos",
  description: "Soft tortillas filled with spicy grilled chicken, fresh veggies, and zesty sauce.",
  price: 1200,
    pic: toca
  },
  {
     id: 6,
  category: "Chicken Shawarma",
  title: " Chicken Shawarma",
  description: "Tender chicken slices wrapped in warm flatbread with fresh veggies and creamy garlic sauce.",
  price: 900,
    pic: shormas
  },
  {
  id: 7,
  category: "Ice Cream",
  title: "Vanilla  Ice Cream",
  description: "Creamy and smooth vanilla ice cream made with real milk and natural flavors.",
  price: 500,
    pic:icee
  },
  {
    id: 8,
  category: "Sandwich",
  title: "Grilled Chicken Sandwich",
  description: "Soft bread filled with grilled chicken, fresh veggies, and creamy sauces for a perfect bite.",
  price: 700,
    pic:sandwichs
  },
  {
  id: 9,
  category: "Juice",
  title: "Fresh Juice",
  description: "Refreshing and natural orange juice made from freshly squeezed oranges.",
  price: 400,
    pic:juices
  },
  {
   id: 10,
  category: "Burger",
  title: "Classic Beef Burger",
  description: "Juicy beef patty with fresh lettuce, tomatoes, cheese, and special sauce in a soft bun.",
  price: 1200,
    pic: pizza
  },
];

export default products;