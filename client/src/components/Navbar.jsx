
import { useState, useEffect, useCallback } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import API from "../api/axios";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const fetchCartCount = useCallback(async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCartCount(0);
      return;
    }

    try {
      const response = await API.get("/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const cartItems =
        response.data.cart?.items ||
        response.data.items ||
        [];

      const count = cartItems.reduce(
        (total, item) => total + (item.quantity || 0),
        0
      );

      setCartCount(count);
    } catch (error) {
      console.error("Navbar cart error:", error);
      setCartCount(0);
    }
  }, []);

  useEffect(() => {
    fetchCartCount();

    window.addEventListener("cartUpdated", fetchCartCount);
    window.addEventListener("storage", fetchCartCount);

    return () => {
      window.removeEventListener("cartUpdated", fetchCartCount);
      window.removeEventListener("storage", fetchCartCount);
    };
  }, [fetchCartCount]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Men", path: "/men" },
    { name: "Women", path: "/women" },
    { name: "Collections", path: "/collections" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="w-full bg-white border-b border-gray-100 relative z-50">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

        <Link to="/" className="text-2xl md:text-3xl font-black tracking-tight">
          FASHION<span className="text-purple-600">ORA.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-medium text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="hover:text-purple-600 transition"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">

          <Link to="/search">
            <Search className="w-5 h-5 hover:text-purple-600" />
          </Link>

          <Link to="/wishlist" className="relative">
            <Heart className="w-5 h-5 hover:text-purple-600" />

            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative">
            <ShoppingBag className="w-5 h-5 hover:text-purple-600" />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to="/login"
            className="hidden sm:flex items-center gap-2 border border-black px-3 py-2 rounded-lg hover:bg-black hover:text-white transition text-sm"
          >
            <UserRound size={18} />
            Login
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 py-4 px-5">
          <div className="flex flex-col gap-5 font-medium">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="hover:text-purple-600"
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-purple-600"
            >
              <UserRound size={18} />
              Login
            </Link>

          </div>
        </nav>
      )}
    </header>
  );
}