
const categories = [
  {
    name: "Men's Fashion",
    description: "Explore the latest men's styles",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700",
    link: "/men",
  },
  {
    name: "Women's Fashion",
    description: "Discover elegant women's outfits",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
    link: "/women",
  },
  {
    name: "Footwear",
    description: "Find your perfect pair",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    link: "/men",
  },
  {
    name: "Accessories",
    description: "Complete your look",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700",
    link: "/women",
  },
];

export default function Collections() {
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {categories.map((category) => (
          <a
            href={category.link}
            key={category.name}
            className="group relative h-[350px] rounded-2xl overflow-hidden"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8 text-white">
              <h2 className="text-3xl font-bold">{category.name}</h2>
              <p className="mt-2">{category.description}</p>
              <span className="mt-4 underline">Explore Now</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
