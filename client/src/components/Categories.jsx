
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

const categoryImages = {
  Men: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700",
  Women: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
  Footwear: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
  Accessories: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700",
};

const categorySubtitles = {
  Men: "Explore Men's Style",
  Women: "Discover New Trends",
  Footwear: "Step Into Style",
  Accessories: "Complete Your Look",
};

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.get("/products");
        const products = response.data.products || [];

        const categoryMap = new Map();

        products.forEach((product) => {
          const name = product.category;

          if (!name) return;

          if (!categoryMap.has(name)) {
            categoryMap.set(name, {
              name,
              count: 0,
              image: categoryImages[name] || product.images?.[0],
            });
          }

          const category = categoryMap.get(name);
          category.count += 1;

          if (!category.image && product.images?.[0]) {
            category.image = product.images[0];
          }
        });

        setCategories(
          Array.from(categoryMap.values()).map((category) => ({
            ...category,
            subtitle: categorySubtitles[category.name] || "Explore Collection",
          }))
        );
      } catch (error) {
        console.error("Categories fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-5 py-16">
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-purple-600 uppercase tracking-widest text-sm font-semibold">
            Explore Collections
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Shop By Category
          </h2>
        </div>

        <Link
          to="/products"
          className="text-sm font-semibold hover:text-purple-600"
        >
          View All →
        </Link>
      </div>

      {loading ? (
        <p className="text-center py-10">Loading categories...</p>
      ) : categories.length === 0 ? (
        <p className="text-center py-10">No categories available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              to={
                category.name === "Men"
                  ? "/men"
                  : category.name === "Women"
                  ? "/women"
                  : "/products"
              }
              key={category.name}
              className="group relative h-[350px] rounded-xl overflow-hidden"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-5 text-white">
                <h3 className="text-2xl font-bold">
                  {category.name === "Men"
                    ? "Men's Fashion"
                    : category.name === "Women"
                    ? "Women's Fashion"
                    : category.name}
                </h3>

                <p className="text-sm mt-2">
                  {category.subtitle} →
                </p>

                <p className="text-xs mt-1 opacity-80">
                  {category.count} Products
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
