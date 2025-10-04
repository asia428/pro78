export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5eadf] text-[#3b2c2a] font-serif">
      {/* Navbar */}
      <header className="flex justify-center items-center py-6 bg-[#8b5e34] shadow-md">
        <h1 className="text-4xl font-extrabold tracking-widest text-[#fdf6ec]">
          Brew & Chill
        </h1>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-6 py-20">
        <h2 className="text-5xl md:text-6xl font-extrabold leading-tight text-[#3b2c2a]">
          Coffee Made with <span className="text-[#8b5e34]">Love</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg text-[#4f3b37]">
          Experience the aroma of freshly brewed coffee, served in a retro-inspired cozy atmosphere.
        </p>
        <button className="mt-8 px-8 py-3 bg-[#8b5e34] text-[#fdf6ec] rounded-lg font-bold hover:bg-[#a27146]">
          Explore Menu
        </button>

        <div className="mt-12 flex justify-center gap-6 flex-wrap">
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
            alt="Coffee Mug"
            className="w-80 rounded-xl shadow-lg border-4 border-[#8b5e34]"
          />
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
            alt="Coffee Mug"
            className="w-80 rounded-xl shadow-lg border-4 border-[#8b5e34]"
          />
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
            alt="Coffee Mug"
            className="w-80 rounded-xl shadow-lg border-4 border-[#8b5e34]"
          />
        </div>
      </section>

      {/* Specials Section */}
      <section className="px-6 py-20 bg-[#e6ccb2]">
        <h3 className="text-3xl font-bold text-center text-[#3b2c2a] mb-12">
          Our Retro Specials
        </h3>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="bg-[#fdf6ec] rounded-xl p-6 shadow-md border border-[#d4a373] hover:scale-105 transition">
            <h4 className="text-xl font-bold text-[#8b5e34]">Espresso Shot</h4>
            <p className="text-[#4f3b37] mt-2">Strong, bold, and timeless.</p>
          </div>
          <div className="bg-[#fdf6ec] rounded-xl p-6 shadow-md border border-[#d4a373] hover:scale-105 transition">
            <h4 className="text-xl font-bold text-[#8b5e34]">Retro Latte</h4>
            <p className="text-[#4f3b37] mt-2">Smooth milk coffee with vintage flair.</p>
          </div>
          <div className="bg-[#fdf6ec] rounded-xl p-6 shadow-md border border-[#d4a373] hover:scale-105 transition">
            <h4 className="text-xl font-bold text-[#8b5e34]">Iced Brew</h4>
            <p className="text-[#4f3b37] mt-2">Cool down with a retro iced delight.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#8b5e34] py-6 text-center text-[#fdf6ec] text-sm">
        © {new Date().getFullYear()} Brew & Chill Café — Serving vintage vibes daily.
      </footer>
    </div>
  );
}
