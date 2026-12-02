
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-content">

                <h2>StyleCart.</h2>

                <p>
                    Your everyday shopping destination.
                    Discover products you'll love.
                </p>

                <div className="footer-links">
                    <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/cart">Cart</Link>
                </div>

                <p className="copyright">
                    © 2026 StyleCart. All Rights Reserved.
                </p>

            </div>

        </footer>
    );
}

export default Footer;
