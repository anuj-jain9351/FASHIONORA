
import { useState } from "react" ;
import { Search as SearchIcon, X } from "lucide-react";
import { useNavigate } from "react-router-dom";


const products = [
  {
    id: 1,
    name: "Classic Black T-Shirt",
    category: "Men",
    price: 799,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  },
  {
    id: 2,
    name: "Casual Denim Jacket",
    category: "Men",
    price: 1499,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
  },
  {
    id: 3,
    name: "Women's Pink Dress",
    category: "Women",
    price: 1299,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
  },
  {
    id: 4,
    name: "Women's Handbag",
    category: "Women",
    price: 999,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
  },
];

export default function Search() {

    const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="max-w-7xl mx-auto px-5 py-14">
      <h1 className="text-4xl font-bold mb-3">Search Products</h1>
      <p className="text-gray-500 mb-8">
        Find your favourite fashion products.
      </p>

      <div className="flex items-center border rounded-full px-5 py-3 mb-10">
        <SearchIcon className="text-gray-500" size={22} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search T-shirts, dresses, jackets..."
          className="w-full outline-none px-3"
        />
{searchTerm && (
<button
  type="button"
  onClick={() => navigate(-1)}
  className="text-gray-500 hover:text-black shrink-0"
  aria-label="Close search"
>
  <X size={22} />
</button>
)}
      </div>

      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500 py-10">
          No products found.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group">
              <div className="h-[300px] overflow-hidden rounded-xl bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <p className="text-gray-500 text-sm mt-4">
                {product.category}
              </p>
              <h3 className="font-semibold mt-1">{product.name}</h3>
              <p className="font-bold mt-2">₹{product.price}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
