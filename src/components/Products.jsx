import { Heart, ShoppingBag } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import {
  addToWishlist,
  removeFromWishlist,
} from "../redux/wishlistSlice";

const products = [
  {
    id: 1,
    name: "Classic Black T-Shirt",
    category: "Men",
    price: 799,
    oldPrice: 1199,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  },
  {
    id: 2,
    name: "Women's Pink Dress",
    category: "Women",
    price: 1299,
    oldPrice: 1799,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
  },
  {
    id: 3,
    name: "Casual Denim Jacket",
    category: "Men",
    price: 1499,
    oldPrice: 1999,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
  },
  {
    id: 4,
    name: "Women's Handbag",
    category: "Women",
    price: 999,
    oldPrice: 1499,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
  },
];

export default function Products() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const wishlistItems = useSelector(
  (state) => state.wishlist.items
);

const handleWishlist = (product) => {
  const exists = wishlistItems.some(
    (item) => item.id === product.id
  );

  if (exists) {
    dispatch(removeFromWishlist(product.id));
  } else {
    dispatch(addToWishlist(product));
  }
};


  return (
    <section id="products" className="max-w-7xl mx-auto px-5 py-16">

      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-purple-600 uppercase tracking-widest text-sm font-semibold">
            Our Collection
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Trending Products
          </h2>
        </div>
        <button className="text-sm font-semibold hover:text-purple-600">
          View All →
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="group">

            <div className="relative h-[320px] bg-gray-100 rounded-xl overflow-hidden">
              <img
  src={product.image}
  alt={product.name}
  onClick={() => navigate(`/product/${product.id}`)}
  className="w-full h-full object-cover group-hover:scale-105 transition duration-500 cursor-pointer"
/>

              <span className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-semibold">
                {product.category}
              </span>

<button
  onClick={() => handleWishlist(product)}
  className="absolute top-3 right-3 bg-white p-2 rounded-full"
  aria-label="Add to wishlist"
>
  <Heart
    size={18}
    className={
      wishlistItems.some((item) => item.id === product.id)
        ? "fill-red-500 text-red-500"
        : "text-gray-700"
    }
  />
</button>

              <button    onClick={() => dispatch(addToCart(product))} className="absolute bottom-3 left-3 right-3 bg-black text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-purple-700 transition">
                <ShoppingBag size={17} />
                Add to Cart
              </button>
            </div>

            <div className="pt-4">
              <h3 className="font-semibold text-base">
                {product.name}
              </h3>

              <div className="flex gap-3 mt-2">
                <span className="font-bold">₹{product.price}</span>
                <span className="text-gray-400 line-through">
                  ₹{product.oldPrice}
                </span>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}