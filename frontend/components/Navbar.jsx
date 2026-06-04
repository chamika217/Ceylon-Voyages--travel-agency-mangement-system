'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => { if (data.success) setUser(data.user); });
  }, [pathname]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    router.push('/');
  };

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/destinations', label: 'Destinations' },
    { href: '/packages', label: 'Packages' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="bg-primary shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-white text-2xl font-bold tracking-wide">
          ✈ Ceylon Voyages
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 items-center">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`text-sm font-medium transition-colors duration-200 ${pathname === link.href ? 'text-accent border-b-2 border-accent pb-1' : 'text-gray-200 hover:text-accent'}`}>
                {link.label}
              </Link>
            </li>
          ))}

          {user ? (
            <li className="flex items-center gap-3 ml-2">
              <Link href="/profile" className="flex items-center gap-2 text-sm text-gray-200 hover:text-accent transition">
                <span className="bg-accent text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs">
                  {user.fullName?.charAt(0).toUpperCase()}
                </span>
                <span className="hidden lg:inline">{user.fullName}</span>
              </Link>
              <button onClick={handleLogout} className="text-xs bg-white text-primary px-3 py-1.5 rounded-lg font-semibold hover:bg-gray-100 transition">
                Logout
              </button>
            </li>
          ) : (
            <li className="flex items-center gap-2 ml-2">
              <Link href="/login" className="text-sm text-gray-200 hover:text-accent transition font-medium">Login</Link>
              <Link href="/register" className="text-sm bg-accent text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-500 transition">Register</Link>
            </li>
          )}
        </ul>

        <button className="md:hidden text-white text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-secondary px-4 py-4">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
              className={`block py-2 text-sm font-medium ${pathname === link.href ? 'text-accent' : 'text-gray-200 hover:text-accent'}`}>
              {link.label}
            </Link>
          ))}
          <div className="border-t border-gray-700 mt-3 pt-3">
            {user ? (
              <>
                <Link href="/profile" onClick={() => setMenuOpen(false)} className="block py-2 text-sm text-gray-200 hover:text-accent">
                  👤 {user.fullName}
                </Link>
                <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="block py-2 text-sm text-red-400">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMenuOpen(false)} className="block py-2 text-sm text-gray-200 hover:text-accent">Login</Link>
                <Link href="/register" onClick={() => setMenuOpen(false)} className="block py-2 text-sm text-accent font-semibold">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
