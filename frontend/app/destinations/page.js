'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const categories = ['All', 'Beach', 'City', 'Culture', 'Adventure', 'Nature'];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1,2,3,4,5].map((s) => (
        <svg key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-gray-500 ml-1">{rating} ({Number(rating * 100).toLocaleString()} reviews)</span>
    </div>
  );
}

export default function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    fetch('/api/destinations')
      .then(r => r.json())
      .then(d => { if (d.success) { setDestinations(d.data); setFiltered(d.data); } })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...destinations];
    if (activeCategory !== 'All') result = result.filter(d => d.category === activeCategory);
    if (search) result = result.filter(d =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.country.toLowerCase().includes(search.toLowerCase())
    );
    if (sortBy === 'price_asc') result.sort((a, b) => a.priceFrom - b.priceFrom);
    else if (sortBy === 'price_desc') result.sort((a, b) => b.priceFrom - a.priceFrom);
    else if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    else result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    setFiltered(result);
  }, [activeCategory, search, sortBy, destinations]);

  const catIcons = { All: '🌍', Beach: '🏖️', City: '🏙️', Culture: '🏛️', Adventure: '🏔️', Nature: '🌿' };

  return (
    <>
      <section className="relative py-32 text-white text-center overflow-hidden"
        style={{ backgroundImage: "linear-gradient(135deg, rgba(15,76,117,0.9), rgba(247,164,64,0.7)), url('https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <p className="uppercase tracking-widest text-accent text-sm mb-3 font-semibold">Explore The World</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">Find Your Perfect <br /><span className="text-accent">Destination</span></h1>
          <p className="text-gray-200 text-lg mb-8">Handpicked destinations with breathtaking experiences</p>
          <div className="max-w-xl mx-auto relative">
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search destinations or countries..."
              className="w-full bg-white text-gray-800 rounded-full px-6 py-4 pr-14 text-sm shadow-xl focus:outline-none" />
            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xl">🔍</span>
          </div>
        </div>
      </section>

      <section className="bg-white shadow-sm sticky top-16 z-40 border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex gap-2 flex-wrap justify-center">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeCategory === cat ? 'bg-primary text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {catIcons[cat]} {cat}
              </button>
            ))}
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none bg-white">
            <option value="featured">⭐ Featured First</option>
            <option value="rating">🏆 Top Rated</option>
            <option value="price_asc">💰 Price: Low to High</option>
            <option value="price_desc">💎 Price: High to Low</option>
          </select>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pt-8 pb-2">
        <p className="text-gray-500 text-sm">{loading ? 'Loading...' : `Showing ${filtered.length} destination${filtered.length !== 1 ? 's' : ''}`}{activeCategory !== 'All' && <span className="ml-1">in <strong>{activeCategory}</strong></span>}</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-20">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
            {[...Array(6)].map((_, i) => <div key={i} className="bg-gray-100 rounded-2xl h-80 animate-pulse" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-lg font-medium">No destinations found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
            {filtered.map((d) => (
              <div key={d._id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative overflow-hidden h-56">
                  <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-accent text-white text-xs px-3 py-1 rounded-full font-semibold">{d.category}</span>
                    {d.featured && <span className="bg-yellow-400 text-yellow-900 text-xs px-3 py-1 rounded-full font-bold">⭐ Featured</span>}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur rounded-xl px-3 py-1.5 text-right shadow">
                    <p className="text-xs text-gray-500">From</p>
                    <p className="text-primary font-bold text-lg leading-none">${d.priceFrom?.toLocaleString()}</p>
                  </div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <p className="text-xs opacity-80">📍 {d.country}</p>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-xl text-primary mb-1">{d.name}</h3>
                  <StarRating rating={d.rating} />
                  <p className="text-gray-500 text-sm leading-relaxed mt-3 line-clamp-2">{d.description}</p>
                  <Link href="/contact" className="mt-4 w-full block text-center bg-primary text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-accent transition">
                    Explore Now →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
