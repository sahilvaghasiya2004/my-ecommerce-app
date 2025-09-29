import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function Navbar() {
    const totalItems = useSelector(state => state.cart.totalItems);

    return (
        <nav className="navbar">
            <div className="nav-brand">
                <Link to="/">E-Commerce Store</Link>
            </div>
            
            <div className="nav-links">
                <Link to="/">Home</Link>
                
                <Link to="/checkout" className="cart-link">
                    Cart 
                    
                    {totalItems > 0 && (
                        <span className="cart-badge">
                            {totalItems}
                        </span>
                    )}
                </Link>

                <Link to="/login">Login</Link> 
             

            </div>

            <style jsx="true">{`
                .navbar {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1rem 2rem;
                    background-color: #333;
                    color: white;
                }
                .nav-brand a, .nav-links a {
                    color: white;
                    text-decoration: none;
                    margin-left: 15px;
                }
                .cart-link {
                    position: relative;
                }
                .cart-badge {
                    background-color: red;
                    color: white;
                    border-radius: 50%;
                    padding: 2px 6px;
                    font-size: 0.75rem;
                    position: absolute;
                    top: -10px;
                    right: -10px;
                }
            `}</style>
        </nav>
    );
}

export default Navbar;