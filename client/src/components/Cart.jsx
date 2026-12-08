
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Cart() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const getHeaders = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  const fetchCart = async () => {
    try {
      const response = await API.get("/cart", getHeaders());

      const items =
        response.data.cart?.items ||
        response.data.items ||
        [];

      const formattedItems = items.map((item) => {
        const product = item.product || item.productId || {};

        return {
          id: item._id,
          productId: product._id || product,
          name: product.name || item.name || "Product",
          price: product.price || item.price || 0,
          image:
            product.images?.[0] ||
            product.image ||
            item.image ||
            "",
          quantity: item.quantity,
          size: item.size || "",
        };
      });

      setCartItems(formattedItems);
    } catch (error) {
      console.error("Cart fetch error:", error);
      alert(
        error.response?.data?.message || "Unable to load cart"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetchCart();
  }, []);

  const updateQuantity = async (item, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await API.put(
        `/cart/update/${item.id}`,
        { quantity: newQuantity },
        getHeaders()
      );

      await fetchCart();
    } catch (error) {
      alert(
        error.response?.data?.message || "Quantity update failed"
      );
    }
  };

  const removeItem = async (itemId) => {
    try {
      await API.delete(
        `/cart/remove/${itemId}`,
        getHeaders()
      );

      await fetchCart();
    } catch (error) {
      alert(
        error.response?.data?.message || "Could not remove product"
      );
    }
  };

  const handleClearCart = async () => {
    try {
      await API.delete("/cart/clear", getHeaders());
      setCartItems([]);
    } catch (error) {
      alert(
        error.response?.data?.message || "Could not clear cart"
      );
    }
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (loading) {
    return (
      <p className="text-center py-20">
        Loading your cart...
      </p>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-5 py-20 text-center">
        <h1 className="text-3xl font-bold">Your Cart is Empty</h1>
        <p className="text-gray-500 mt-3">
          Add some products to your cart.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-black text-white px-6 py-3 rounded-full mt-6"
        >
          Continue Shopping
        </button>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-5 py-14">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row gap-5 border-b pb-6"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full sm:w-32 h-36 object-cover rounded-xl"
              />

              <div className="flex-1">
                <h2 className="font-semibold text-lg">
                  {item.name}
                </h2>

                <p className="font-bold mt-2">
                  ₹{item.price}
                </p>

                {item.size && (
                  <p className="text-gray-500 text-sm mt-1">
                    Size: {item.size}
                  </p>
                )}

                <div className="flex items-center gap-4 mt-4">
                  <button
                    onClick={() =>
                      updateQuantity(item, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                    className="border px-3 py-1 rounded disabled:opacity-40"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(item, item.quantity + 1)
                    }
                    className="border px-3 py-1 rounded"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-600 text-sm mt-4"
                >
                  Remove
                </button>
              </div>

              <p className="font-bold">
                ₹{item.price * item.quantity}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-5">
            Order Summary
          </h2>

          <div className="flex justify-between mb-4">
            <span>Subtotal</span>
            <span>₹{totalPrice}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="border-t pt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>

          <button
            onClick={() => navigate("/checkout")}
            className="w-full bg-black text-white py-3 rounded-full mt-6"
          >
            Checkout
          </button>

          <button
            onClick={handleClearCart}
            className="w-full text-red-600 mt-4"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </section>
  );
}