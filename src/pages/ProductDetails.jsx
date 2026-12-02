
import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import "./ProductDetails.css";

function ProductDetails({ addToCart }) {
    const { id } = useParams();

    const product = products.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        return (
            <div className="product-not-found">
                <h2>Product Not Found</h2>
                <Link to="/products">Back to Products</Link>
            </div>
        );
    }

    return (
        <div className="product-details">
            <img src={product.image} alt={product.name} />

            <div className="details-info">
                <h1>{product.name}</h1>
                <p className="details-category">
                    Category: {product.category}
                </p>
                <p>{product.description}</p>
                <h2>₹{product.price}</h2>

                <button onClick={() => addToCart(product)}>
                    Add to Cart
                </button>

                <br /><br />

                <Link to="/products">Back to Products</Link>
            </div>
        </div>
    );
}

export default ProductDetails;
