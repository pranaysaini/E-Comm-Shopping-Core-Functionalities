
import React, { useContext } from 'react';
import products from '../products';
import { Link } from 'react-router-dom';
import { cart } from './CartContext';
import { useNavigate } from 'react-router-dom';

const MyProducts = () => {
  const cartCont = useContext(cart);
  const navigate = useNavigate();

  const addFunc = (product) =>{
    cartCont.addToCart(product);
    navigate("/cartpage"); // Navigate to the cart page after adding the product
  }

  return (
    <div style={{display: 'flex', gap: 5, margin: 5}}>
      {
        products.map((product, index) => (
        <div key={product.id || index} >
            <Link to={`/products/${product.name}`}>
                <img src={product.image} alt="image" />
                <h1>{product.name}</h1>
            </Link>

            <h3>₹{product.price}</h3>

            <button 
              style={{color: 'white', background: "black", padding: 10, cursor:'pointer'}}
              onClick={() => addFunc(product)}
            >
              Add To Cart
            </button>
        </div>
      ))
      }
    </div>
  )
}

export default MyProducts