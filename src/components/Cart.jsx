
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../redux/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-5 py-20 text-center">
        <h1 className="text-3xl font-bold">Your Cart is Empty</h1>
        <p className="text-gray-500 mt-3">
          Add some products to your cart.
        </p>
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
                <h2 className="font-semibold text-lg">{item.name}</h2>
                <p className="font-bold mt-2">₹{item.price}</p>

                <div className="flex items-center gap-4 mt-4">
                  <button
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                    className="border px-3 py-1 rounded"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => dispatch(increaseQuantity(item.id))}
                    className="border px-3 py-1 rounded"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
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
          <h2 className="text-xl font-bold mb-5">Order Summary</h2>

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

          <button  onClick={() => navigate("/checkout")}  className="w-full bg-black text-white py-3 rounded-full mt-6">
            Checkout
          </button>

          <button
            onClick={() => dispatch(clearCart())}
            className="w-full text-red-600 mt-4"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </section>
  );
}
