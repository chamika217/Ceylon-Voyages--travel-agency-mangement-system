'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch('/api/packages')
      .then(r => r.json())
      .then(d => { if (d.success) setPackages(d.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const badgeColors = {
    'Best Seller': 'bg-red-500',
    'Popular': 'bg-blue-500',
    'Romantic': 'bg-pink-500',
    'Value Deal': 'bg-green-500',
    'New': 'bg-purple-500',
    'Luxury': 'bg-yellow-500',
  };

  const discount = (orig, price) => orig ? Math.round((1 - price / orig) * 100) : 0;

  return (
    <>
      <section className="relative py-32 text-white text-center"
        style={{ backgroundImage: "linear-gradient(135deg, rgba(27,38,44,0.95), rgba(15,76,117,0.8)), url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="max-w-3xl mx-auto px-4">
          <p className="uppercase tracking-widest text-accent text-sm mb-3 font-semibold">All Inclusive</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Travel <span className="text-accent">Packages</span></h1>
          <p className="text-gray-200 text-lg">Carefully curated packages with everything included</p>
          <div className="flex justify-center gap-8 mt-10">
            {[['✈️', 'Flights Included'], ['🏨', 'Hotels Included'], ['🍽️', 'Meals Included'], ['🎯', 'Activities Included']].map(([icon, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl mb-1">{icon}</div>
                <p className="text-xs text-gray-300">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-20">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => <div key={i} className="bg-gray-100 rounded-2xl h-96 animate-pulse" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div key={pkg._id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <div className="relative overflow-hidden h-52">
                  <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {pkg.badge && (
                    <div className={`absolute top-3 left-3 ${badgeColors[pkg.badge] || 'bg-gray-500'} text-white text-xs px-3 py-1 rounded-full font-bold shadow`}>
                      {pkg.badge}
                    </div>
                  )}
                  {pkg.originalPrice && discount(pkg.originalPrice, pkg.price) > 0 && (
                    <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                      -{discount(pkg.originalPrice, pkg.price)}%
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 text-white">
                    <p className="font-bold text-lg leading-none">{pkg.name}</p>
                    <p className="text-xs opacity-80 mt-0.5">📍 {pkg.destination} · ⏱ {pkg.duration}</p>
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      {pkg.originalPrice && (
                        <p className="text-xs text-gray-400 line-through">${pkg.originalPrice?.toLocaleString()}</p>
                      )}
                      <p className="text-2xl font-bold text-primary">${pkg.price?.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">per person</p>
                    </div>
                    <div className="text-right text-xs text-gray-500">
                      <p>👥 Max {pkg.maxPeople} people</p>
                    </div>
                  </div>

                  <ul className="space-y-1.5 mb-5 flex-grow">
                    {pkg.includes?.map((item) => (
                      <li key={item} className="text-gray-600 text-sm flex items-center gap-2">
                        <span className="text-green-500 font-bold">✓</span> {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-2">
                    <button onClick={() => setSelected(pkg)}
                      className="flex-1 border-2 border-primary text-primary py-2.5 rounded-xl font-semibold text-sm hover:bg-primary hover:text-white transition">
                      Details
                    </button>
                    <Link href="/contact"
                      className="flex-1 text-center bg-accent text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-orange-500 transition">
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Package Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4 py-8">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden max-h-screen overflow-y-auto">
            <div className="relative h-56">
              <img src={selected.image} alt={selected.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <button onClick={() => setSelected(null)}
                className="absolute top-4 right-4 bg-white/20 backdrop-blur text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/40 transition text-lg">×</button>
              <div className="absolute bottom-4 left-5 text-white">
                <h2 className="text-2xl font-bold">{selected.name}</h2>
                <p className="text-sm opacity-80">📍 {selected.destination} · ⏱ {selected.duration}</p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6 bg-light rounded-xl p-4">
                <div>
                  {selected.originalPrice && <p className="text-sm text-gray-400 line-through">${selected.originalPrice?.toLocaleString()}</p>}
                  <p className="text-3xl font-bold text-primary">${selected.price?.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">per person · Max {selected.maxPeople} people</p>
                </div>
                {selected.badge && (
                  <span className={`${badgeColors[selected.badge] || 'bg-gray-500'} text-white px-4 py-2 rounded-full text-sm font-bold`}>
                    {selected.badge}
                  </span>
                )}
              </div>
              <h3 className="font-bold text-gray-800 mb-3">What's Included:</h3>
              <ul className="space-y-2 mb-6">
                {selected.includes?.map(item => (
                  <li key={item} className="flex items-center gap-3 text-gray-700 text-sm">
                    <span className="bg-green-100 text-green-600 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact" onClick={() => setSelected(null)}
                className="block text-center bg-primary text-white py-3 rounded-xl font-bold hover:bg-accent transition">
                Book This Package →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
