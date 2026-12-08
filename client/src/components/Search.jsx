
import { useEffect, useState } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Search() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");
        setProducts(response.data.products || []);
      } catch (error) {
        console.error("Search products error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase().trim();

    return (
      product.name?.toLowerCase().includes(search) ||
      product.category?.toLowerCase().includes(search) ||
      product.subCategory?.toLowerCase().includes(search) ||
      product.description?.toLowerCase().includes(search)
    );
  });

  return (
    <section className="max-w-7xl mx-auto px-5 py-14">

      <h1 className="text-4xl font-bold mb-3">
        Search Products
      </h1>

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
            aria-label="Clear search"
          >
            <X size={22} />
          </button>
        )}
      </div>

      {loading ? (
        <p className="text-center text-gray-500 py-10">
          Loading products...
        </p>
      ) : filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500 py-10">
          No products found.
        </p>
      ) : (
        <>
          <p className="text-gray-500 mb-6">
            {filteredProducts.length} Products Found
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {filteredProducts.map((product) => (
              <div
                key={product._id}
                onClick={() => navigate(`/product/${product._id}`)}
                className="group cursor-pointer"
              >

                <div className="h-[300px] overflow-hidden rounded-xl bg-gray-100">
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

                <p className="font-bold mt-2">
                  ₹{product.price}
                </p>

              </div>
            ))}

          </div>
        </>
      )}

    </section>
  );
}
