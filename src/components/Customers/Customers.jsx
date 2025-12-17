import { customers } from "../../data/customers";

export default function Customers() {
  return (
    <section className="py-12 md:py-16 bg-gray-100">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">
        Our Customers
      </h2>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {customers.map((c, i) => (
            <div
              key={i}
              className="bg-white p-5 md:p-6 rounded-xl shadow-sm
                         flex flex-col items-center
                         transition hover:shadow-lg hover:-translate-y-1"
            >
              <img
                src={c.logo}
                alt={c.name}
                className="h-14 sm:h-16 md:h-20 object-contain"
              />

              <p className="mt-3 text-sm sm:text-base font-medium text-center text-gray-700">
                {c.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
