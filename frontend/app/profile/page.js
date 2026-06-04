'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const meRes = await fetch('/api/auth/me');
        const meData = await meRes.json();
        if (!meData.success) { router.push('/login'); return; }
        setUser(meData.user);

        const inqRes = await fetch('/api/user/inquiries');
        const inqData = await inqRes.json();
        if (inqData.success) setInquiries(inqData.data);
      } catch {
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-gray-400">
          <div className="text-4xl mb-3">⏳</div>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="bg-primary text-white w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold flex-shrink-0">
            {user?.fullName?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-grow text-center sm:text-left">
            <h1 className="text-2xl font-bold text-primary">{user?.fullName}</h1>
            <p className="text-gray-500 text-sm mt-1">✉️ {user?.email}</p>
            <p className="text-gray-400 text-xs mt-1">📋 {inquiries.length} inquiry{inquiries.length !== 1 ? 's' : ''} submitted</p>
          </div>
          <div className="flex gap-3">
            <Link href="/contact"
              className="bg-primary text-white text-sm px-4 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition">
              New Inquiry
            </Link>
            <button onClick={handleLogout}
              className="bg-gray-100 text-gray-600 text-sm px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition">
              Logout
            </button>
          </div>
        </div>

        {/* Inquiries */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-lg font-bold text-gray-800">My Inquiries</h2>
            <p className="text-gray-500 text-sm mt-1">All your travel inquiries submitted to us</p>
          </div>

          {inquiries.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <div className="text-5xl mb-4">✈️</div>
              <p className="font-medium text-gray-500 mb-2">No inquiries yet!</p>
              <p className="text-sm mb-6">Submit your first travel inquiry and we'll get back to you.</p>
              <Link href="/contact" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition text-sm">
                Submit an Inquiry
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {inquiries.map((inq, idx) => (
                <div key={inq._id} className="p-5 hover:bg-gray-50 transition flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 text-blue-600 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-800 text-sm">{inq.destination}</span>
                        <span className="bg-accent text-white text-xs px-2 py-0.5 rounded-full">✈ Trip</span>
                      </div>
                      <p className="text-gray-500 text-xs">Submitted on {formatDate(inq.createdAt)}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelected(inq)}
                    className="bg-blue-50 text-blue-600 text-xs px-3 py-1.5 rounded-lg hover:bg-blue-100 transition font-medium flex-shrink-0">
                    View Details
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-xl font-bold text-gray-800">Inquiry Details</h3>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">×</button>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Destination', value: selected.destination, icon: '📍' },
                { label: 'Full Name', value: selected.fullName, icon: '👤' },
                { label: 'Email', value: selected.email, icon: '✉️' },
                { label: 'Phone', value: selected.phone, icon: '📞' },
                { label: 'Submitted', value: formatDate(selected.createdAt), icon: '🕐' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                  <span className="text-lg">{item.icon}</span>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">{item.label}</p>
                    <p className="text-gray-800 text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 font-medium mb-1">💬 Message</p>
                <p className="text-gray-800 text-sm leading-relaxed">{selected.message}</p>
              </div>
            </div>
            <button onClick={() => setSelected(null)}
              className="w-full mt-6 bg-gray-100 text-gray-700 py-2.5 rounded-lg font-semibold hover:bg-gray-200 transition text-sm">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
