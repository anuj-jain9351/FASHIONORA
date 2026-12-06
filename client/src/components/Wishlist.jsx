
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { removeFromWishlist } from "../redux/wishlistSlice";
import { addToCart } from "../redux/cartSlice";

export default function Wishlist() {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  return (
    <section className="max-w-7xl mx-auto px-5 py-14">
      <h1 className="text-4xl font-bold mb-3">My Wishlist</h1>
      <p className="text-gray-500 mb-10">
        Your favourite fashion products.
      </p>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-16">
          <Heart size={45} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-xl font-semibold">Your Wishlist is Empty</h2>
          <p className="text-gray-500 mt-2 mb-6">
            Add products you love to your wishlist.
          </p>
          <Link
            to="/"
            className="inline-block bg-black text-white px-6 py-3 rounded-full"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map((product) => (
            <div key={product.id} className="group">
              <div className="h-[300px] overflow-hidden rounded-xl bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-gray-500 text-sm mt-4">
                {product.category}
              </p>
              <h3 className="font-semibold mt-1">{product.name}</h3>
              <p className="font-bold mt-2">₹{product.price}</p>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => dispatch(addToCart(product))}
                  className="flex-1 bg-black text-white py-3 rounded-lg flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={18} />
                  Add to Cart
                </button>

                <button
                  onClick={() =>
                    dispatch(removeFromWishlist(product.id))
                  }
                  className="border p-3 rounded-lg hover:text-red-500"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
