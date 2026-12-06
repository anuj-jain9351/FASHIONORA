import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";



const womenProducts = [
  {
    id: 1,
    name: "Women's Pink Dress",
    category: "Dresses",
    price: 1299,
    oldPrice: 1799,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
  },
  {
    id: 2,
    name: "Women's Handbag",
    category: "Accessories",
    price: 999,
    oldPrice: 1499,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
  },
  {
    id: 3,
    name: "Elegant Summer Dress",
    category: "Western Wear",
    price: 1599,
    oldPrice: 2199,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600",
  },
  {
    id: 4,
    name: "Women's Casual Outfit",
    category: "Casual Wear",
    price: 1199,
    oldPrice: 1699,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  },
];

export default function Women() {
    const dispatch = useDispatch();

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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {womenProducts.map((product) => (
          <div key={product.id} className="group">

            <div className="h-[320px] overflow-hidden rounded-xl bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>

            <p className="text-gray-500 text-sm mt-4">
              {product.category}
            </p>

            <h3 className="font-semibold mt-1">
              {product.name}
            </h3>

            <div className="flex gap-3 mt-2">
              <span className="font-bold">
                ₹{product.price}
              </span>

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
