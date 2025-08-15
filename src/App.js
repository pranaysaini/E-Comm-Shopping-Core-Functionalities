import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MyProducts from './Shop/MyProducts';
import SingleProduct from './Shop/SingleProduct';
import CartContext from './Shop/CartContext';
import Cartpage from './Shop/Cartpage';

function App() {
  return (
    
    <CartContext>
      <Router>
        <Routes>
          <Route path="/products" element={<MyProducts />}/>
          <Route path="/products/:name" element={<SingleProduct />} />
          <Route path="/cartpage" element={<Cartpage />} />
        </Routes>
      </Router>
    </CartContext>

      
    
  );
}

export default App;
