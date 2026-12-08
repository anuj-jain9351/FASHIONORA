
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

const categoryImages = {
  Men: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700",
  Women: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
};

export default function Collections() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const response = await API.get("/products");
        const products = response.data.products || [];

        const collectionMap = new Map();

        products.forEach((product) => {
          const category = product.category;
          const subCategory = product.subCategory?.trim();
          const name = subCategory || category;

          if (!category || !name) return;

          const key = `${category}-${name}`;

          if (!collectionMap.has(key)) {
            collectionMap.set(key, {
              name,
              category,
              count: 0,
              image:
                product.images?.[0] ||
                categoryImages[category] ||
                "",
            });
          }

          collectionMap.get(key).count += 1;
        });

        setCollections(Array.from(collectionMap.values()));
      } catch (error) {
        console.error("Collections fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-5 py-14">
      <div className="text-center mb-12">
        <p className="text-purple-600 uppercase tracking-widest text-sm font-semibold">
          FASHIONORA
        </p>

        <h1 className="text-4xl md:text-5xl font-bold mt-3">
          Explore Collections
        </h1>

        <p className="text-gray-500 mt-4">
          Find your style from our latest fashion collections.
        </p>
      </div>

      {loading ? (
        <p className="text-center py-10">Loading collections...</p>
      ) : collections.length === 0 ? (
        <p className="text-center py-10">
          No collections available.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {collections.map((collection) => (
            <Link
              to={collection.category === "Men" ? "/men" : "/women"}
              key={`${collection.category}-${collection.name}`}
              className="group relative h-[350px] rounded-2xl overflow-hidden"
            >
              <img
                src={collection.image}
                alt={collection.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8 text-white">
                <p className="text-sm uppercase tracking-widest">
                  {collection.category}
                </p>

                <h2 className="text-3xl font-bold mt-1">
                  {collection.name}
                </h2>

                <p className="mt-2">
                  {collection.count} Products
                </p>

                <span className="mt-4 underline">
                  Explore Now →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
