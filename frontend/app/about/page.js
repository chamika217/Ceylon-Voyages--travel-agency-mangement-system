export default function About() {
  const team = [
    { name: 'Amal Perera', role: 'Founder & CEO', img: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { name: 'Nimali Silva', role: 'Travel Consultant', img: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { name: 'Kasun Fernando', role: 'Operations Manager', img: 'https://randomuser.me/api/portraits/men/55.jpg' },
  ];
  return (
    <>
      <section className="py-28 text-white text-center"
        style={{ backgroundImage: `linear-gradient(rgba(15,76,117,0.75), rgba(27,38,44,0.85)), url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <h1 className="text-5xl font-bold mb-4">About Us</h1>
        <p className="text-gray-200 max-w-xl mx-auto">Passionate travelers helping you discover the world since 2009.</p>
      </section>

      <section className="py-20 max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-4">Ceylon Voyages was founded in 2009 with a simple mission: to make world-class travel accessible to everyone. Starting from Colombo, Sri Lanka, we have grown to serve thousands of travelers across Asia, Europe, and beyond.</p>
            <p className="text-gray-600 leading-relaxed">Our team of experienced travel consultants craft personalized itineraries that match your dreams, budget, and schedule.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600" alt="Travel" className="rounded-xl shadow-lg w-full h-72 object-cover" />
        </div>
      </section>

      <section className="bg-light py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">Our core values drive everything we do</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { icon: '🌍', title: 'Global Reach', desc: '50+ destinations across 30 countries.' },
              { icon: '💎', title: 'Premium Service', desc: 'Handpicked hotels and 24/7 support.' },
              { icon: '❤️', title: 'Personalized Trips', desc: 'Every itinerary tailored to your needs.' },
            ].map((v) => (
              <div key={v.title} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-bold text-primary text-lg mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 max-w-5xl mx-auto px-4 text-center">
        <h2 className="section-title">Meet Our Team</h2>
        <p className="section-subtitle">The passionate people behind your journeys</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {team.map((m) => (
            <div key={m.name} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition">
              <img src={m.img} alt={m.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="font-bold text-primary text-lg">{m.name}</h3>
              <p className="text-gray-500 text-sm">{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
