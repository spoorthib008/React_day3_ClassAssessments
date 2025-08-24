import React, { useState, useEffect } from 'react';

const ShoppingCart = () => {
    const [cartItems, setCartItems] = useState([
        { id: 1, name: 'Product 1', quantity: 1 },
        { id: 2, name: 'Product 2', quantity: 2 }
    ]);

    // Update page title when cart items change
    useEffect(() => {
        const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
        document.title = `Cart (${totalItems} items)`;
        
        // Cleanup function to reset title when component unmounts
        return () => {
            document.title = 'React App';
        };
    }, [cartItems]);

    const addItem = () => {
        const newItem = {
            id: Date.now(),
            name: `Product ${cartItems.length + 1}`,
            quantity: 1
        };
        setCartItems([...cartItems, newItem]);
    };

    const removeItem = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    const updateQuantity = (id, newQuantity) => {
        setCartItems(cartItems.map(item =>
            item.id === id ? { ...item, quantity: newQuantity } : item
        ));
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Shopping Cart</h2>
            <button onClick={addItem} style={{ marginBottom: '20px', padding: '10px' }}>
                Add Item
            </button>
            
            <div>
                {cartItems.map(item => (
                    <div key={item.id} style={{ 
                        border: '1px solid #ccc', 
                        padding: '10px', 
                        margin: '10px 0',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <span>{item.name}</span>
                        <div>
                            <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}>
                                -
                            </button>
                            <span style={{ margin: '0 10px' }}>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                +
                            </button>
                            <button 
                                onClick={() => removeItem(item.id)}
                                style={{ marginLeft: '10px', color: 'red' }}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ShoppingCart;