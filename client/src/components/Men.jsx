import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";


const menProducts = [
  {
    id: 1,
    name: "Classic Black T-Shirt",
    category: "T-Shirts",
    price: 799,
    oldPrice: 1199,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  },
  {
    id: 2,
    name: "Casual Denim Jacket",
    category: "Jackets",
    price: 1499,
    oldPrice: 1999,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
  },
  {
    id: 3,
    name: "Men's Casual Shirt",
    category: "Shirts",
    price: 999,
    oldPrice: 1499,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600",
  },
  {
    id: 4,
    name: "Men's Fashion Outfit",
    category: "Casual Wear",
    price: 1299,
    oldPrice: 1799,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600",
  },
];

export default function Men() {

    const dispatch = useDispatch();
  return (
    <section className="max-w-7xl mx-auto px-5 py-14">
      <div className="bg-[#eee9e3] rounded-2xl p-10 md:p-16 mb-12">
        <p className="text-purple-700 uppercase tracking-widest text-sm font-semibold">
          FASHIONORA MEN
        </p>
        <h1 className="text-4xl md:text-6xl font-bold mt-3">
          Upgrade Your Style.
        </h1>
        <p className="text-gray-600 mt-4">
          Discover the latest collection of men's fashion.
        </p>
      </div>

      <div className="flex justify-between items-center mb-8">
        <div>
          <p className="text-purple-600 text-sm font-semibold uppercase tracking-widest">
            Explore Fashion
          </p>
          <h2 className="text-3xl font-bold mt-2">Men's Collection</h2>
        </div>
        <p className="text-gray-500">{menProducts.length} Products</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {menProducts.map((product) => (
          <div key={product.id} className="group">
            <div className="h-[320px] overflow-hidden rounded-xl bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>

            <p className="text-gray-500 text-sm mt-4">{product.category}</p>
            <h3 className="font-semibold mt-1">{product.name}</h3>

            <div className="flex gap-3 mt-2">
              <span className="font-bold">₹{product.price}</span>
              <span className="text-gray-400 line-through">
                ₹{product.oldPrice}
              </span>
            </div>
<button
  onClick={() => dispatch(addToCart(product))}
  className="w-full bg-black text-white py-3 rounded-full mt-4 hover:bg-purple-700 transition"
>
  Add to Cart
</button>
          </div>
        ))}
      </div>
    </section>
  );
}
