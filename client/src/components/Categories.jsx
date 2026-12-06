
const categories = [
  {
    name: "Men's Fashion",
    subtitle: "Explore Men's Style",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700",
    link: "#men",
  },
  {
    name: "Women's Fashion",
    subtitle: "Discover New Trends",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
    link: "#women",
  },
  {
    name: "Footwear",
    subtitle: "Step Into Style",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    link: "#footwear",
  },
  {
    name: "Accessories",
    subtitle: "Complete Your Look",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700",
    link: "#accessories",
  },
];

export default function Categories() {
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

        <a href="#products" className="text-sm font-semibold hover:text-purple-600">
          View All →
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {categories.map((category) => (
          <a
            href={category.link}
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
                {category.name}
              </h3>

              <p className="text-sm mt-2">
                {category.subtitle} →
              </p>
            </div>
          </a>
        ))}

      </div>
    </section>
  );
}
