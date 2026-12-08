
import { useEffect, useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import API from "../api/axios";
import { addToCart } from "../redux/cartSlice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../redux/wishlistSlice";

export default function Products() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");

        const formattedProducts = response.data.products.map(
          (product) => ({
            ...product,
            id: product._id,
            image: product.images?.[0] || "",
          })
        );

        setProducts(formattedProducts);
      } catch (error) {
        console.error("Products fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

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


const handleAddToCart = async (product) => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
    return;
  }

  try {
    await API.post(
      "/cart/add",
      {
        productId: product.id,
        quantity: 1,
        size: product.sizes?.[0] || "M",
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Product added to cart!");
    window.dispatchEvent(new Event("cartUpdated"));
  } catch (error) {
    alert(
      error.response?.data?.message || "Could not add product to cart"
    );
  }
};


  return (
    <section
      id="products"
      className="max-w-7xl mx-auto px-5 py-16"
    >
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

      {loading ? (
        <p className="text-center py-10">
          Loading products...
        </p>
      ) : products.length === 0 ? (
        <p className="text-center py-10">
          No products available.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group">
              <div className="relative h-[320px] bg-gray-100 rounded-xl overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  onClick={() =>
                    navigate(`/product/${product.id}`)
                  }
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
                      wishlistItems.some(
                        (item) => item.id === product.id
                      )
                        ? "fill-red-500 text-red-500"
                        : "text-gray-700"
                    }
                  />
                </button>

<button
  onClick={() => handleAddToCart(product)}
  className="absolute bottom-3 left-3 right-3 bg-black text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-purple-700 transition"
>
  <ShoppingBag size={17} />
  Add to Cart
</button>
              </div>

              <div className="pt-4">
                <h3 className="font-semibold text-base">
                  {product.name}
                </h3>

                <div className="flex gap-3 mt-2">
                  <span className="font-bold">
                    ₹{product.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
