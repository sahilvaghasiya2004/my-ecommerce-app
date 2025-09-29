import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function CheckoutPage() {
    const cartItems = useSelector(state => state.cart.items);
    const navigate = useNavigate();

    const totalPrice = useMemo(() => {
        return cartItems.reduce(
            (sum, item) => sum + (item.price * item.quantity), 
            0
        );
    }, [cartItems]);

    if (cartItems.length === 0) {
        return (
            <div className="checkout-container empty-cart">
                <h2>Your Cart is Empty 🛒</h2>
                <p>Add some products from the <span onClick={() => navigate('/')} style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}>Home Page</span> to proceed to checkout.</p>
            </div>
        );
    }

    const handleCheckout = () => {
        alert(`Order placed successfully! Total Amount: $${totalPrice.toFixed(2)}`);
    };


    return (
        <div className="checkout-container">
            <h2>Checkout Summary</h2>

            <div className="cart-list">
                {cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                        <div className="item-details">
                            <h3 className="item-title">{item.title}</h3>
                            <p>Price: ${item.price.toFixed(2)}</p>
                            <p>Quantity: {item.quantity}</p>
                            <p className="item-subtotal">
                                Subtotal: **${(item.price * item.quantity).toFixed(2)}**
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="checkout-summary">
                <div className="total-row">
                    <span>Total Items:</span>
                    <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
                </div>
                <div className="total-row grand-total">
                    <h3>Grand Total:</h3>
                    <h3>${totalPrice.toFixed(2)}</h3>
                </div>
                
                <button 
                    className="checkout-button" 
                    onClick={handleCheckout}
                >
                    Proceed to Payment
                </button>
            </div>
        </div>
    );
}

export default CheckoutPage;