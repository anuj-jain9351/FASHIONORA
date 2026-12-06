
import { useEffect,useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { ShoppingBag, Heart, Minus, Plus } from "lucide-react";
import { addToCart } from "../redux/cartSlice";

const products = [
  {
    id: 1,
    name: "Classic Black T-Shirt",
    category: "Men",
    price: 799,
    oldPrice: 1199,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
    description: "A classic black T-shirt with a comfortable fit. Perfect for everyday casual styling.",
  },
  {
    id: 2,
    name: "Women's Pink Dress",
    category: "Women",
    price: 1299,
    oldPrice: 1799,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800",
    description: "An elegant pink dress designed for a stylish and comfortable look.",
  },
  {
    id: 3,
    name: "Casual Denim Jacket",
    category: "Men",
    price: 1499,
    oldPrice: 1999,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
    description: "A versatile denim jacket that adds a modern touch to your everyday outfit.",
  },
  {
    id: 4,
    name: "Women's Handbag",
    category: "Women",
    price: 999,
    oldPrice: 1499,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
    description: "A stylish handbag suitable for everyday use and special occasions.",
  },
];

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");
  useEffect(() => {
  window.scrollTo(0, 0);
}, []);

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Product Not Found</h2>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        ...product,
        quantity,
        size: selectedSize,
        id: `${product.id}-${selectedSize}`,
      })
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-5 py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        <div className="h-[450px] md:h-[550px] bg-gray-100 rounded-2xl overflow-hidden">
          <img
            src={product.image}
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
            <span className="text-gray-400 line-through">
              ₹{product.oldPrice}
            </span>
          </div>

          <p className="text-gray-600 leading-7 mt-6">
            {product.description}
          </p>

          <div className="mt-8">
            <h3 className="font-semibold mb-3">Select Size</h3>
            <div className="flex gap-3">
              {["S", "M", "L", "XL", "XXL"].map((size) => (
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

          <div className="mt-8">
            <h3 className="font-semibold mb-3">Quantity</h3>
            <div className="flex items-center border rounded-lg w-fit">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-3"
              >
                <Minus size={18} />
              </button>

              <span className="px-4">{quantity}</span>

              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="p-3"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="mt-8 bg-black text-white py-4 rounded-lg flex items-center justify-center gap-3 hover:bg-purple-700 transition"
          >
            <ShoppingBag size={20} />
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}
