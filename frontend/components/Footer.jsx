import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-secondary text-gray-300 pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3 className="text-white text-xl font-bold mb-3">✈ Ceylon Voyages</h3>
          <p className="text-sm leading-relaxed">Your trusted travel partner for discovering the most beautiful destinations around the world.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[['/', 'Home'], ['/about', 'About'], ['/destinations', 'Destinations'], ['/packages', 'Packages'], ['/contact', 'Contact']].map(([href, label]) => (
              <li key={href}><Link href={href} className="hover:text-accent transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Contact Us</h4>
          <div className="text-sm space-y-1">
            <p>📍 Colombo, Sri Lanka</p>
            <p>📞 +94 11 234 5678</p>
            <p>✉️ info@ceylonvoyages.com</p>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Ceylon Voyages. All rights reserved.
      </div>
    </footer>
  );
}
