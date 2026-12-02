
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ cartCount }) {
    return (
        <nav className="navbar">

            <div className="logo">
                <Link to="/">StyleCart.</Link>
            </div>

            <ul className="nav-links">
                <li>
                    <Link to="/">Home</Link>
                </li>

                <li>
                    <Link to="/products">Products</Link>
                </li>

                <li>
                    <Link to="/cart">
                        🛒 Cart ({cartCount})
                    </Link>
                </li>
            </ul>

        </nav>
    );
}

export default Navbar;
