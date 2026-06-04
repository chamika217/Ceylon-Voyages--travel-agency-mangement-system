import Link from 'next/link';

const destinations = [
  { name: 'Maldives', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400', desc: 'Crystal clear waters and stunning overwater bungalows.' },
  { name: 'Bali, Indonesia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400', desc: 'Tropical paradise with rich culture and lush landscapes.' },
  { name: 'Paris, France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400', desc: 'The city of love, art, and magnificent architecture.' },
  { name: 'Santorini, Greece', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400', desc: 'Iconic white buildings and breathtaking Aegean sunsets.' },
  { name: 'Tokyo, Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400', desc: 'Where ancient traditions meet futuristic innovation.' },
  { name: 'Sri Lanka', image: 'https://images.unsplash.com/photo-1586892477838-2b96e85e0f96?w=400', desc: 'The Pearl of the Indian Ocean — nature, culture, history.' },
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center text-white text-center"
        style={{ backgroundImage: `linear-gradient(rgba(15,76,117,0.7), rgba(27,38,44,0.8)), url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="max-w-3xl px-4">
          <p className="uppercase tracking-widest text-accent text-sm mb-4 font-semibold">Welcome to Ceylon Voyages</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">Explore the World With Us</h1>
          <p className="text-lg text-gray-200 mb-8 leading-relaxed">Discover breathtaking destinations, tailor-made travel packages, and unforgettable adventures crafted just for you.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/packages" className="btn-primary">View Packages</Link>
            <Link href="/contact" className="btn-outline">Plan My Trip</Link>
          </div>
        </div>
      </section>

      <section className="bg-primary text-white py-10">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[['5000+', 'Happy Travelers'], ['50+', 'Destinations'], ['15+', 'Years Experience'], ['24/7', 'Support']].map(([num, label]) => (
            <div key={label}><p className="text-3xl font-bold text-accent">{num}</p><p className="text-sm text-gray-300 mt-1">{label}</p></div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="section-title">Popular Destinations</h2>
          <p className="section-subtitle">Handpicked places our travelers love the most</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((d) => (
              <div key={d.name} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
                <div className="overflow-hidden h-48">
                  <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-5 text-left">
                  <h3 className="font-bold text-lg text-primary mb-2">{d.name}</h3>
                  <p className="text-gray-500 text-sm">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/destinations" className="inline-block mt-10 btn-primary">See All Destinations</Link>
        </div>
      </section>

      <section className="py-24 text-white text-center"
        style={{ backgroundImage: `linear-gradient(rgba(15,76,117,0.85), rgba(15,76,117,0.85)), url('https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Ready for Your Next Adventure?</h2>
          <p className="text-gray-200 mb-8">Contact us today and let us plan your dream trip!</p>
          <Link href="/contact" className="btn-primary text-lg">Get in Touch</Link>
        </div>
      </section>
    </>
  );
}
