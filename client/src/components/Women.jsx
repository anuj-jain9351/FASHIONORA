
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Women() {
  const [womenProducts, setWomenProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchWomenProducts = async () => {
      try {
        const response = await API.get("/products");

        const products = response.data.products || [];

        const filteredProducts = products.filter(
          (product) => product.category === "Women"
        );

        setWomenProducts(filteredProducts);
      } catch (error) {
        console.error("Women products error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWomenProducts();
  }, []);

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
          productId: product._id,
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
        error.response?.data?.message ||
        "Could not add product to cart"
      );
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-5 py-14">

      <div className="bg-[#f5e9ee] rounded-2xl p-10 md:p-16 mb-12">
        <p className="text-purple-700 uppercase tracking-widest text-sm font-semibold">
          FASHIONORA WOMEN
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mt-3">
          Elegance Meets Style.
        </h1>

        <p className="text-gray-600 mt-4">
          Explore the latest trends in women's fashion.
        </p>
      </div>

      <div className="flex justify-between items-center mb-8">
        <div>
          <p className="text-purple-600 text-sm font-semibold uppercase tracking-widest">
            Explore Fashion
          </p>

          <h2 className="text-3xl font-bold mt-2">
            Women's Collection
          </h2>
        </div>

        <p className="text-gray-500">
          {womenProducts.length} Products
        </p>
      </div>

      {loading ? (
        <p className="text-center py-10">
          Loading products...
        </p>
      ) : womenProducts.length === 0 ? (
        <p className="text-center py-10">
          No women's products available.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {womenProducts.map((product) => (
            <div key={product._id} className="group">

              <div className="h-[320px] overflow-hidden rounded-xl bg-gray-100">
                <img
                  src={product.images?.[0]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <p className="text-gray-500 text-sm mt-4">
                {product.subCategory || product.category}
              </p>

              <h3 className="font-semibold mt-1">
                {product.name}
              </h3>

              <div className="flex gap-3 mt-2">
                <span className="font-bold">
                  ₹{product.price}
                </span>
              </div>

              <button
                onClick={() => handleAddToCart(product)}
                className="w-full bg-black text-white py-3 rounded-full mt-4 hover:bg-purple-700 transition"
              >
                Add to Cart
              </button>

            </div>
          ))}

        </div>
      )}

    </section>
  );
}
