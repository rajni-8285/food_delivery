
const pizzas = [
    {
        id: 1,
        name: "Margherita",
        description: "Classic cheese, fresh basil and tomato sauce.",
        price: 199,
        category: "Veg",
        image: "/images/margherita.jpg",
    },
    {
        id: 2,
        name: "Farmhouse",
        description: "Capsicum, onion, tomato and mozzarella.",
        price: 299,
        category: "Veg",
        image: "/images/farmhouse.jpg",
        rating: 4.7,
    },
    {
        id: 3,
        name: "Paneer Tikka",
        description: "Spiced paneer, onion and creamy tikka sauce.",
        price: 329,
        category: "Veg",
        image: "/images/paneer-tikka.jpg",
        rating: 4.8,
    },
    {
        id: 4,
        name: "Veggie Delight",
        description: "A delicious mix of fresh garden vegetables.",
        price: 249,
        category: "Veg",
        image: "/images/pepperoni.jpg",
        rating: 4.4,
    },
    {
        id: 5,
        name: "Pepperoni",
        description: "Loaded with pepperoni and mozzarella cheese.",
        price: 399,
        category: "Non-Veg",
        image: "/images/veggie-delight.jpg",
        rating: 4.9,
    },
    {
        id: 6,
        name: "Chicken Supreme",
        description: "Chicken chunks, peppers and cheesy goodness.",
        price: 379,
        category: "Non-Veg",
        image: "/images/chicken-supereme.jpg",
        rating: 4.7,
    },
];

export async function GET() {
    return Response.json({
        success: true,
        pizzas,
    });
}
