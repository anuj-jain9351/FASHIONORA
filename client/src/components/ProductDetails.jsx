
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ShoppingBag, Minus, Plus } from "lucide-react";
import API from "../api/axios";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchProduct = async () => {
      try {
        const response = await API.get(`/products/${id}`);
        const productData = response.data.product || response.data;

        setProduct(productData);
        setSelectedSize(productData.sizes?.[0] || "");
      } catch (error) {
        console.error("Product details error:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    if (product.sizes?.length > 0 && !selectedSize) {
      alert("Please select a size");
      return;
    }

    try {
      await API.post(
        "/cart/add",
        {
          productId: product._id,
          quantity,
          size: selectedSize || "M",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      window.dispatchEvent(new Event("cartUpdated"));
      alert("Product added to cart!");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Could not add product to cart"
      );
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        Loading product details...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Product Not Found</h2>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-5 py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        <div className="h-[450px] md:h-[550px] bg-gray-100 rounded-2xl overflow-hidden">
          <img
            src={product.images?.[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">

          <p className="text-purple-600 uppercase tracking-widest text-sm font-semibold">
            {product.category}
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-3">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mt-5">
            <span className="text-2xl font-bold">
              ₹{product.price}
            </span>
          </div>

          <p className="text-gray-600 leading-7 mt-6">
            {product.description || "No description available."}
          </p>

          {product.sizes?.length > 0 && (
            <div className="mt-8">
              <h3 className="font-semibold mb-3">Select Size</h3>

              <div className="flex gap-3 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border rounded-lg ${
                      selectedSize === size
                        ? "bg-black text-white"
                        : "hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <h3 className="font-semibold mb-3">Quantity</h3>

            <div className="flex items-center border rounded-lg w-fit">
              <button
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
                className="p-3"
              >
                <Minus size={18} />
              </button>

              <span className="px-4">{quantity}</span>

              <button
                onClick={() =>
                  setQuantity((q) =>
                    Math.min(product.stock || 99, q + 1)
                  )
                }
                disabled={quantity >= product.stock}
                className="p-3 disabled:opacity-40"
              >
                <Plus size={18} />
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-2">
              {product.stock > 0
                ? `${product.stock} items available`
                : "Out of stock"}
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="mt-8 bg-black text-white py-4 rounded-lg flex items-center justify-center gap-3 hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingBag size={20} />
            {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
          </button>

        </div>
      </div>
    </section>
  );
}
