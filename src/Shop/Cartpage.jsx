
import React from 'react';
import { cart } from './CartContext';
import { useContext } from 'react';

const Cartpage = () => {
  const CartCont = useContext(cart);

  if (!CartCont.cartItems.length) {
    return <div>Your cart is empty.</div>;
  }

  // Calculate grand total
  const grandTotal = CartCont.cartItems.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  );

  return (
    <div>
      {CartCont.cartItems.map((item, idx) => (
        <div key={item.id || idx} style={{ marginBottom: 20 }}>
          <img src={item.image} alt={item.name} style={{ width: 100 }} />
          <div>{item.name}</div>
          <h3>₹{item.price}</h3>
          <h5>Quantity: {item.quantity}</h5>
        </div>
      ))}
      <hr />
      <h2>Grand Total: ₹{grandTotal}</h2>
    </div>
  );
};

export default Cartpage;