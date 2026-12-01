
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Men from "./components/Men";
import Women from "./components/Women";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Collections from "./components/Collections";
import Contact from "./components/Contact";
import Search from "./components/Search";
import Wishlist from "./components/Wishlist";
import ProductDetails from "./components/ProductDetails";
import Register from "./components/Register";
import Login from "./components/Login";
import Checkout from "./components/Checkout";
function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <Products />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/cart" element={<Cart />} />
           <Route path="/wishlist" element={<Wishlist />} />
             <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/search" element={<Search />} />
           <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />


     
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
