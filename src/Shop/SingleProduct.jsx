import React from 'react';
import { useParams } from 'react-router-dom';
import products from '../products';
import { useContext } from 'react';
import { cart } from './CartContext';
import { useNavigate } from 'react-router-dom';

const SingleProduct = () => {

    const {name} = useParams();
    const product = products.find((p) => (p.name) === name);

    const cartCont = useContext(cart);
    const navigate = useNavigate();


    if(!product){
        return <h2>Product Not Found</h2>
    }

    const addFunc = () => {
      cartCont.addToCart(product);
      navigate("/cartpage"); // Assuming you want to navigate to the cart page after adding the product
    }
  return (
   <div style={{ padding: 20 }}>
      <img src={product.image} alt={product.name} />
      <h1>{product.name}</h1>
      <h3>₹{product.price}</h3>
      <p>{product.description}</p>

      <button onClick={addFunc}>Add to cart</button>
    </div>
  )
}

export default SingleProduct