
import React from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import "./Home.css";

function Home({ addToCart }) {

    const featuredProducts = products.slice(0, 4);

    return (
        <div className="home">

            {/* Hero Section */}

            <section className="hero">

                <div className="hero-content">

                    <h1>
                        Discover Your
                        <span> Perfect Style</span>
                    </h1>

                    <p>
                        Explore amazing products at great prices.
                        Find everything you need in one place.
                    </p>

                    <Link to="/products" className="shop-btn">
                        Shop Now
                    </Link>

                </div>

            </section>


            {/* Featured Products */}

            <section className="featured-section">

                <h2>Featured Products</h2>

                <p className="section-description">
                    Explore some of our popular products.
                </p>

                <div className="product-grid">

                    {featuredProducts.map((product) => (

                        <ProductCard
                            key={product.id}
                            product={product}
                            addToCart={addToCart}
                        />

                    ))}

                </div>

                <Link to="/products" className="view-all-btn">
                    View All Products
                </Link>

            </section>

        </div>
    );
}

export default Home;
