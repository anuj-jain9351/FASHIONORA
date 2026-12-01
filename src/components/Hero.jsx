
export default function Hero() {
  return (
    <section className="w-full px-3 sm:px-4 md:px-0 py-4 md:py-0">
      <div className="relative min-h-[600px] md:min-h-[550px] rounded-2xl md:rounded-none overflow-hidden bg-[#eee9e3] flex items-center">

        {/* Hero Content */}
        <div className="relative z-10 p-6 sm:p-8 md:p-16 max-w-xl">

          <p className="uppercase tracking-[4px] text-xs sm:text-sm mb-5">
            New Season Collection
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.15]">
            Style That
            <br />
            <span className="text-purple-700 whitespace-nowrap">
              Defines You.
            </span>
          </h1>

          <p className="text-gray-600 mt-5 text-base sm:text-lg max-w-sm">
            Discover the latest fashion trends for Men and Women.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3 sm:gap-4 mt-8">

            <a
              href="/men"
              className="bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-purple-700 transition"
            >
              Shop Men
            </a>

            <a
              href="/women"
              className="border border-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-black hover:text-white transition"
            >
              Shop Women
            </a>

          </div>
        </div>

        {/* Hero Image */}
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
          alt="Fashion collection"
          className="absolute right-0 top-0 w-full md:w-1/2 h-full object-cover"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#eee9e3] via-[#eee9e3]/90 to-transparent md:w-3/4 pointer-events-none" />

      </div>
    </section>
  );
}
