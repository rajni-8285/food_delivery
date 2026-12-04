
const menu = [
    { id: 1, name: "Margherita", price: 199 },
    { id: 2, name: "Farmhouse", price: 299 },
    { id: 3, name: "Paneer Tikka", price: 329 },
    { id: 4, name: "Veggie Delight", price: 249 },
    { id: 5, name: "Pepperoni", price: 399 },
    { id: 6, name: "Chicken Supreme", price: 379 },
];

export async function POST(request) {
    try {
        const body = await request.json();

        const { customer, items, address } = body;

        if (!customer?.name || !customer?.email) {
            return Response.json(
                { success: false, message: "Customer details are required." },
                { status: 400 }
            );
        }

        if (!address?.trim()) {
            return Response.json(
                { success: false, message: "Delivery address is required." },
                { status: 400 }
            );
        }

        if (!Array.isArray(items) || items.length === 0) {
            return Response.json(
                { success: false, message: "Your cart is empty." },
                { status: 400 }
            );
        }

        const orderItems = [];

        for (const item of items) {
            const pizza = menu.find((p) => p.id === Number(item.id));
            const quantity = Number(item.quantity);

            if (!pizza || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
                return Response.json(
                    { success: false, message: "Invalid pizza or quantity." },
                    { status: 400 }
                );
            }

            orderItems.push({
                id: pizza.id,
                name: pizza.name,
                price: pizza.price,
                quantity,
                subtotal: pizza.price * quantity,
            });
        }

        const total = orderItems.reduce(
            (sum, item) => sum + item.subtotal,
            0
        );

        const orderId = `PH${Date.now().toString().slice(-8)}`;

        const order = {
            orderId,
            customer: {
                name: customer.name,
                email: customer.email,
            },
            address: address.trim(),
            items: orderItems,
            total,
            status: "Confirmed",
            createdAt: new Date().toISOString(),
        };

        console.log("New Pizza Hub order:", order);

        return Response.json(
            {
                success: true,
                message: "Order placed successfully!",
                order,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Order API error:", error);

        return Response.json(
            { success: false, message: "Something went wrong while placing your order." },
            { status: 500 }
        );
    }
}
