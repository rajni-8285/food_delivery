
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const router = useRouter();

    const [user, setUser] = useState(null);
    const [pizzas, setPizzas] = useState([]);
    const [cart, setCart] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [address, setAddress] = useState("");
    const [loading, setLoading] = useState(true);
    const [placingOrder, setPlacingOrder] = useState(false);
    const [error, setError] = useState("");
    const [order, setOrder] = useState(null);

    // Load user and menu
    useEffect(() => {
        const savedUser = localStorage.getItem("pizzaUser");

        if (!savedUser) {
            router.replace("/login");
            return;
        }

        try {
            setUser(JSON.parse(savedUser));
        } catch {
            localStorage.removeItem("pizzaUser");
            router.replace("/login");
            return;
        }

        async function loadPizzas() {
            try {
                const response = await fetch("/api/pizzas");
                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error("Could not load menu.");
                }

                setPizzas(data.pizzas);
            } catch (err) {
                setError(err.message || "Could not load pizzas.");
            } finally {
                setLoading(false);
            }
        }

        loadPizzas();
    }, [router]);

    // Search and filter
    const filteredPizzas = useMemo(() => {
        return pizzas.filter((pizza) => {
            const matchesSearch = pizza.name
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || pizza.category === category;

            return matchesSearch && matchesCategory;
        });
    }, [pizzas, search, category]);

    // Cart calculations
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const cartTotal = cart.reduce((sum, item) => {
        const pizza = pizzas.find((p) => p.id === item.id);
        return sum + (pizza ? pizza.price * item.quantity : 0);
    }, 0);

    function addToCart(pizza) {
        setCart((previousCart) => {
            const existing = previousCart.find((item) => item.id === pizza.id);

            if (existing) {
                return previousCart.map((item) =>
                    item.id === pizza.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...previousCart, { id: pizza.id, quantity: 1 }];
        });
    }

    function increaseQuantity(id) {
        setCart((previousCart) =>
            previousCart.map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    }

    function decreaseQuantity(id) {
        setCart((previousCart) =>
            previousCart
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    }

    function getQuantity(id) {
        return cart.find((item) => item.id === id)?.quantity || 0;
    }

    // Place order
    async function placeOrder() {
        setError("");

        if (cart.length === 0) {
            setError("Please add at least one pizza to your cart.");
            return;
        }

        if (!address.trim()) {
            setError("Please enter your delivery address.");
            return;
        }

        setPlacingOrder(true);

        try {
            const response = await fetch("/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    customer: user,
                    address,
                    items: cart,
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Order could not be placed.");
            }

            setOrder(data.order);
            setCart([]);
            setAddress("");
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setPlacingOrder(false);
        }
    }

    function logout() {
        localStorage.removeItem("pizzaUser");
        router.replace("/login");
    }

    if (!user || loading) {
        return (
            <div className="loading-screen">
                <span className="loading-emoji">🍕</span>
                <p>Preparing something delicious...</p>
            </div>
        );
    }

    return (
        <main className="dashboard">
            {/* Header */}
            <header className="dashboard-header">
                <a href="/dashboard" className="dashboard-brand">
                    <span className="brand-icon">🍕</span>
                    <span>Pizza Hub</span>
                </a>

                <div className="header-right">
                    <div className="header-user">
                        <div className="user-avatar">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <small>Welcome back</small>
                            <strong>{user.name}</strong>
                        </div>
                    </div>

                    <button onClick={logout} className="logout-button">
                        Logout
                    </button>
                </div>
            </header>

            {/* Hero */}
            <section className="dashboard-hero">
                <div className="hero-text">
                    <span className="eyebrow">MADE WITH LOVE & CHEESE</span>
                    <h1>
                        Happiness is
                        <br />
                        <span>a slice of pizza.</span>
                    </h1>
                    <p>
                        Freshly baked, deliciously cheesy and made just for you.
                        What are you craving today?
                    </p>
                    <a href="#menu" className="hero-button">
                        Explore our menu ↓
                    </a>
                </div>

                <div className="hero-image">
                    <img

                        src="/images/famous_pizza.jpg"
                        alt="Delicious freshly baked pizza"
                    />
                    <div className="hero-image-badge">
                        <strong>100%</strong>
                        <span>Fresh & tasty</span>
                    </div>
                </div>
            </section>

            {/* Menu */}
            <section className="menu-section" id="menu">
                <div className="menu-heading">
                    <div>
                        <span className="eyebrow">OUR MENU</span>
                        <h2>Find your favourite.</h2>
                    </div>

                    <div className="cart-indicator">
                        🛒 <span>{cartCount} items</span>
                    </div>
                </div>

                {/* Search and filters */}
                <div className="menu-toolbar">
                    <div className="search-box">
                        <span>⌕</span>
                        <input
                            type="text"
                            placeholder="Search your favourite pizza..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="category-filters">
                        {["All", "Veg", "Non-Veg"].map((item) => (
                            <button
                                key={item}
                                onClick={() => setCategory(item)}
                                className={`filter-button ${category === item ? "active" : ""
                                    }`}
                            >
                                {item === "Veg" && "🟢 "}
                                {item === "Non-Veg" && "🔴 "}
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Pizza cards */}
                {error && !order && (
                    <div className="error-message">{error}</div>
                )}

                {filteredPizzas.length === 0 && !loading ? (
                    <div className="empty-menu">
                        <span>🍕</span>
                        <h3>No pizzas found</h3>
                        <p>Try another search or category.</p>
                    </div>
                ) : (
                    <div className="pizza-grid">
                        {filteredPizzas.map((pizza) => (
                            <article className="pizza-card" key={pizza.id}>
                                <div className="pizza-image">
                                    <img src={pizza.image} alt={pizza.name} />
                                    <span
                                        className={`pizza-category ${pizza.category === "Veg" ? "veg" : "nonveg"
                                            }`}
                                    >
                                        {pizza.category === "Veg" ? "🟢 Veg" : "🔴 Non-Veg"}
                                    </span>
                                    <span className="pizza-rating">★ {pizza.rating}</span>
                                </div>

                                <div className="pizza-card-content">
                                    <div className="pizza-card-title">
                                        <h3>{pizza.name}</h3>
                                        <strong>₹{pizza.price}</strong>
                                    </div>

                                    <p className="pizza-description">{pizza.description}</p>

                                    {getQuantity(pizza.id) === 0 ? (
                                        <button
                                            className="add-button"
                                            onClick={() => addToCart(pizza)}
                                        >
                                            <span>＋</span> Add to cart
                                        </button>
                                    ) : (
                                        <div className="quantity-control">
                                            <button
                                                onClick={() => decreaseQuantity(pizza.id)}
                                                aria-label={`Decrease ${pizza.name} quantity`}
                                            >
                                                −
                                            </button>

                                            <strong>{getQuantity(pizza.id)}</strong>

                                            <button
                                                onClick={() => increaseQuantity(pizza.id)}
                                                aria-label={`Increase ${pizza.name} quantity`}
                                            >
                                                +
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            {/* Cart and checkout */}
            <section className="checkout-section" id="cart">
                <div className="checkout-heading">
                    <span className="eyebrow">YOUR ORDER</span>
                    <h2>Ready to dig in?</h2>
                </div>

                <div className="checkout-card">
                    <div className="checkout-items">
                        {cart.length === 0 ? (
                            <div className="cart-empty">
                                <span>🛒</span>
                                <h3>Your cart is empty</h3>
                                <p>Add something delicious from our menu.</p>
                            </div>
                        ) : (
                            cart.map((item) => {
                                const pizza = pizzas.find((p) => p.id === item.id);

                                if (!pizza) return null;

                                return (
                                    <div className="cart-item" key={item.id}>
                                        <img src={pizza.image} alt={pizza.name} />

                                        <div className="cart-item-info">
                                            <strong>{pizza.name}</strong>
                                            <small>₹{pizza.price} each</small>
                                        </div>

                                        <div className="cart-quantity">
                                            <button onClick={() => decreaseQuantity(item.id)}>
                                                −
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => increaseQuantity(item.id)}>
                                                +
                                            </button>
                                        </div>

                                        <strong className="cart-item-total">
                                            ₹{pizza.price * item.quantity}
                                        </strong>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    <div className="checkout-summary">
                        <h3>Order summary</h3>

                        <div className="summary-line">
                            <span>Items ({cartCount})</span>
                            <span>₹{cartTotal}</span>
                        </div>

                        <div className="summary-line">
                            <span>Delivery</span>
                            <span className="free-delivery">FREE</span>
                        </div>

                        <div className="summary-total">
                            <span>Total</span>
                            <strong>₹{cartTotal}</strong>
                        </div>

                        <div className="form-group address-group">
                            <label htmlFor="address">Delivery address</label>
                            <textarea
                                id="address"
                                rows="3"
                                placeholder="Enter your complete delivery address..."
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                            />
                        </div>

                        {error && <p className="error-message">{error}</p>}

                        <button
                            className="place-order-button"
                            onClick={placeOrder}
                            disabled={placingOrder || cart.length === 0}
                        >
                            {placingOrder ? "Placing order..." : "Place my order →"}
                        </button>

                        <p className="checkout-note">
                            🔒 Your order details are processed securely.
                        </p>
                    </div>
                </div>
            </section>

            {/* Order confirmation */}
            {order && (
                <div className="success-overlay">
                    <div className="success-modal">
                        <div className="success-icon">✓</div>

                        <span className="eyebrow">ORDER CONFIRMED</span>
                        <h2>Thank you, {order.customer.name}!</h2>
                        <p>Your pizza is being prepared. We hope you enjoy every bite!</p>

                        <div className="order-number">
                            <small>ORDER ID</small>
                            <strong>{order.orderId}</strong>
                        </div>

                        <div className="confirmation-items">
                            {order.items.map((item) => (
                                <div key={item.id} className="confirmation-item">
                                    <span>
                                        {item.name} × {item.quantity}
                                    </span>
                                    <strong>₹{item.subtotal}</strong>
                                </div>
                            ))}
                        </div>

                        <div className="confirmation-total">
                            <span>Total paid</span>
                            <strong>₹{order.total}</strong>
                        </div>

                        <button
                            className="place-order-button"
                            onClick={() => setOrder(null)}
                        >
                            Back to menu
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}
