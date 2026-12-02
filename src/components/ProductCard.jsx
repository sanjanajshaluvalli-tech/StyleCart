
import React from "react";
import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product, addToCart }) {

    return (
        <div className="product-card">

            <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                decoding="async"
                width="300"
                height="250"
            />

            <div className="product-info">

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <h4>₹{product.price}</h4>

                <div className="product-buttons">

                    <Link to={`/product/${product.id}`}>
                        View Details
                    </Link>

                    <button onClick={() => addToCart(product)}>
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductCard;
