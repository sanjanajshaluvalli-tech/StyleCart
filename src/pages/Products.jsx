
import React, { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Products.css";

function Products({ addToCart }) {

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filteredProducts = products.filter((product) => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;

    });

    return (
        <div className="products-page">

            <h1>Our Products</h1>

            <p className="products-description">
                Explore our collection and find your favourites.
            </p>

            {/* Search Bar */}

            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
            />

            {/* Category Filter */}

            <div className="category-buttons">

                {["All", "Electronics", "Fashion", "Accessories"].map((item) => (

                    <button
                        key={item}
                        className={category === item ? "active" : ""}
                        onClick={() => setCategory(item)}
                    >
                        {item}
                    </button>

                ))}

            </div>

            {/* Product Display */}

            <div className="product-grid">

                {filteredProducts.length > 0 ? (

                    filteredProducts.map((product) => (

                        <ProductCard
                            key={product.id}
                            product={product}
                            addToCart={addToCart}
                        />

                    ))

                ) : (

                    <p className="no-products">
                        No products found.
                    </p>

                )}

            </div>

        </div>
    );
}

export default Products;
