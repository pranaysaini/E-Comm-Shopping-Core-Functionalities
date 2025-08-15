import React, { createContext, use } from 'react'
import { useContext, useState, useEffect } from 'react';

export const cart = createContext();

const CartContext = ({children}) => {

  const [cartItems, setCartItems] = useState([]);

    const addToCart = (products) =>{
      setCartItems((prev) => {
        // Check if the product already exists in the cart
        // If it does, increase the quantity
        const existing = prev.find((item) => item.id === products.id);

        if(existing){
          return prev.map((item) =>
                  item.id === products.id
                  ? {...item, quantity:item.quantity+1}
                  : item         
          );    
        }
        else{
          return [...prev, {...products, quantity: 1}]
        }
      })
    }


  return (

    <cart.Provider value={{cartItems, addToCart}}>
      {children}
    </cart.Provider>
    
  )
}

export default CartContext