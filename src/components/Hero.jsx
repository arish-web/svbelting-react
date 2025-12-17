import HeroCarousel from "./HeroCarousel";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white">
      <div
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 
                      px-4 sm:px-6 md:px-8 py-14 sm:py-16 md:py-20 items-center"
      >
        {/* LEFT */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            Conveyor Belts <br className="hidden sm:block" />
            Built for Industry
          </h1>

          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-blue-100">
            High-performance conveyor & transmission belts for manufacturing,
            logistics and automation industries.
          </p>

          <ul className="mt-5 sm:mt-6 space-y-2 text-sm sm:text-base">
            <li>✔ Steel Hinge & Modular Conveyor Belts</li>
            <li>✔ PU / PVC / Rubber Conveyor Belts</li>
            <li>✔ Timing, V & Poly-V Belts</li>
          </ul>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded font-semibold w-full sm:w-auto">
              View Products
            </button>
            <button className="border border-white px-6 py-3 rounded w-full sm:w-auto">
              Get Enquiry
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="order-first md:order-last">
          <HeroCarousel />
        </div>
      </div>
    </section>
  );
}
