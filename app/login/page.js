
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    function handleLogin(e) {
        e.preventDefault();

        if (!name.trim() || !email.trim()) {
            setError("Please enter your name and email.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        const user = {
            name: name.trim(),
            email: email.trim(),
        };

        localStorage.setItem("pizzaUser", JSON.stringify(user));

        router.push("/dashboard");
    }

    return (
        <main className="login-page">
            <section className="login-left">
                <div className="login-brand">
                    <span className="brand-icon">🍕</span>
                    <span>Pizza Hub</span>
                </div>

                <div className="login-content">
                    <span className="eyebrow">FRESH FROM OUR OVEN</span>

                    <h1>
                        Good pizza.
                        <br />
                        Good mood.
                        <br />
                        <span>Good moments.</span>
                    </h1>

                    <p>
                        Your favourite flavours, freshly baked and delivered with love.
                    </p>

                    <div className="login-food-image">
                        <img
                            src="/images/famous_pizza.jpg"
                            alt="Freshly baked pizza"
                        />
                    </div>

                    <div className="login-tagline">
                        Made fresh. Served happy. ❤️
                    </div>
                </div>
            </section>

            <section className="login-right">
                <div className="login-form-wrapper">
                    <div className="mobile-brand">🍕 Pizza Hub</div>

                    <span className="eyebrow">WELCOME TO PIZZA HUB</span>
                    <h2>Let's get you something delicious.</h2>
                    <p className="login-subtitle">
                        Enter your details to explore our menu.
                    </p>

                    <form onSubmit={handleLogin} className="login-form">
                        <div className="form-group">
                            <label htmlFor="name">Your name</label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                maxLength={60}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email address</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                maxLength={100}
                                required
                            />
                        </div>

                        {error && <p className="error-message">{error}</p>}

                        <button type="submit" className="login-button">
                            Explore menu <span>→</span>
                        </button>
                    </form>

                    <div className="login-bottom">
                        <span>🍅</span> Fresh ingredients, always.
                    </div>
                </div>
            </section>
        </main>
    );
}
