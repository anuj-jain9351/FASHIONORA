
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import API from "../api/axios";

export default function Checkout() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const token = localStorage.getItem("token");

  const headers = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchCart = async () => {
      try {
        const response = await API.get("/cart", headers);

        const items =
          response.data.cart?.items ||
          response.data.items ||
          [];

        const formattedItems = items.map((item) => {
          const product = item.product || item.productId || {};

          return {
            id: item._id,
            name: product.name || item.name || "Product",
            price: product.price || item.price || 0,
            quantity: item.quantity,
            image:
              product.images?.[0] ||
              product.image ||
              item.image ||
              "",
            size: item.size || "",
          };
        });

        setCartItems(formattedItems);
      } catch (error) {
        alert(
          error.response?.data?.message ||
          "Unable to load cart"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    try {
      setPlacingOrder(true);

      const response = await API.post(
        "/orders",
        {
          shippingAddress: formData,
          paymentMethod,
        },
        headers
      );

      alert(
        response.data.message || "Order placed successfully!"
      );

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Order could not be placed"
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <p className="text-center py-20">
        Loading checkout...
      </p>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold">
          Your Cart is Empty
        </h2>

        <button
          onClick={() => navigate("/")}
          className="mt-6 bg-black text-white px-6 py-3 rounded-lg"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-5 py-14">
      <h1 className="text-3xl font-bold mb-10">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <form onSubmit={handlePlaceOrder}>
            <h2 className="text-xl font-bold mb-6">
              Shipping Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Mobile Number"
                pattern="[0-9]{10}"
                value={formData.phone}
                onChange={handleChange}
                required
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                required
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                required
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="text"
                name="pincode"
                placeholder="PIN Code"
                pattern="[0-9]{6}"
                value={formData.pincode}
                onChange={handleChange}
                required
                className="border rounded-lg px-4 py-3"
              />

              <textarea
                name="address"
                placeholder="Full Delivery Address"
                rows="4"
                value={formData.address}
                onChange={handleChange}
                required
                className="border rounded-lg px-4 py-3 md:col-span-2"
              />
            </div>

            <h2 className="text-xl font-bold mt-10 mb-5">
              Payment Method
            </h2>

            <label className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={(e) =>
                  setPaymentMethod(e.target.value)
                }
              />

              <span>Cash on Delivery (COD)</span>
            </label>

            <button
              type="submit"
              disabled={placingOrder}
              className="mt-8 w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-purple-700 transition disabled:opacity-60"
            >
              {placingOrder
                ? "Placing Order..."
                : `Place Order - ₹${total}`}
            </button>
          </form>
        </div>

        <div className="bg-gray-50 rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <ShoppingBag size={21} />
            Order Summary
          </h2>

          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between gap-3"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    Qty: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold">
                  ₹{item.price * item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t mt-6 pt-5 space-y-3">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹{shipping}</span>
            </div>

            <div className="border-t pt-4 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
