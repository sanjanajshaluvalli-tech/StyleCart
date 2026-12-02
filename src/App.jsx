
import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

import "./App.css";

function App() {
    const [cart, setCart] = useState([]);
    const [message, setMessage] = useState("");

    // Add product to cart
    const addToCart = (product) => {
        setCart((previousCart) => {
            const existingProduct = previousCart.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {
                return previousCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...previousCart, { ...product, quantity: 1 }];
        });

        setMessage(product.name + " added to cart successfully!");

        setTimeout(() => {
            setMessage("");
        }, 2500);
    };

    // Update quantity
    const updateQuantity = (id, change) => {
        setCart((previousCart) =>
            previousCart
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity + change }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // Remove product
    const removeFromCart = (id) => {
        setCart((previousCart) =>
            previousCart.filter((item) => item.id !== id)
        );
    };

    // Calculate cart count
    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <BrowserRouter>

            <Navbar cartCount={cartCount} />

            {/* Success Message */}
            {message && (
                <div className="success-message">
                    ✓ {message}
                </div>
            )}

            <Routes>
                <Route
                    path="/"
                    element={<Home addToCart={addToCart} />}
                />

                <Route
                    path="/products"
                    element={<Products addToCart={addToCart} />}
                />

                <Route
                    path="/product/:id"
                    element={<ProductDetails addToCart={addToCart} />}
                />

                <Route
                    path="/cart"
                    element={
                        <Cart
                            cart={cart}
                            updateQuantity={updateQuantity}
                            removeFromCart={removeFromCart}
                        />
                    }
                />

                <Route
                    path="*"
                    element={<h2>404 - Page Not Found</h2>}
                />
            </Routes>

            <Footer />

        </BrowserRouter>
    );
}

export default App;
