import { PROPERTYLISTINGSAMPLE } from "@/constants";

export default function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="h-[60vh] bg-gray-900 flex items-center">
        <div className="max-w-7xl mx-auto px-4 text-white">
          <h2 className="text-4xl font-bold mb-4">
            Find your favorite place here!
          </h2>
          <p className="text-lg">
            The best prices for over 2 million properties worldwide.
          </p>
        </div>
      </section>

      {/* LISTING SECTION */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROPERTYLISTINGSAMPLE.map((property) => (
            <div key={property.name} className="border rounded-lg overflow-hidden">

              <img
                src={property.image}
                alt={property.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <h3 className="font-semibold">{property.name}</h3>
                <p className="text-sm">⭐ {property.rating}</p>
                <p className="font-bold mt-2">${property.price}</p>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
