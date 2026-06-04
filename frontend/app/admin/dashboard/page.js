'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('inquiries');
  const [inquiries, setInquiries] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [selected, setSelected] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchAll = async () => {
    try {
      const [inqRes, destRes, pkgRes] = await Promise.all([
        fetch('/api/admin/inquiries'),
        fetch('/api/destinations'),
        fetch('/api/packages'),
      ]);
      if (inqRes.status === 401) { router.push('/admin/login'); return; }
      const [inqData, destData, pkgData] = await Promise.all([inqRes.json(), destRes.json(), pkgRes.json()]);
      if (inqData.success) setInquiries(inqData.data);
      if (destData.success) setDestinations(destData.data);
      if (pkgData.success) setPackages(pkgData.data);
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleDeleteInquiry = async (id) => {
    if (!confirm('Delete this inquiry?')) return;
    setDeleting(id);
    const res = await fetch(`/api/admin/inquiries/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) { setInquiries(inquiries.filter(i => i._id !== id)); if (selected?._id === id) setSelected(null); }
    setDeleting(null);
  };

  const handleDeleteDest = async (id) => {
    if (!confirm('Delete this destination?')) return;
    setDeleting(id);
    const res = await fetch(`/api/destinations/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) setDestinations(destinations.filter(d => d._id !== id));
    setDeleting(null);
  };

  const handleDeletePkg = async (id) => {
    if (!confirm('Delete this package?')) return;
    setDeleting(id);
    const res = await fetch(`/api/packages/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) setPackages(packages.filter(p => p._id !== id));
    setDeleting(null);
  };

  const handleLogout = async () => { await fetch('/api/admin/logout', { method: 'POST' }); router.push('/admin/login'); };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  const filtered = inquiries.filter(i =>
    i.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const tabs = [
    { id: 'inquiries', label: 'Inquiries', count: inquiries.length, icon: '📋' },
    { id: 'destinations', label: 'Destinations', count: destinations.length, icon: '🌍' },
    { id: 'packages', label: 'Packages', count: packages.length, icon: '✈️' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-primary text-white px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <span className="text-2xl">✈</span>
          <div><h1 className="text-lg font-bold">Ceylon Voyages</h1><p className="text-xs text-blue-200">Admin Dashboard</p></div>
        </div>
        <div className="flex items-center gap-4">
          <a href="/" target="_blank" className="text-blue-200 text-sm hover:text-white transition">View Website ↗</a>
          <button onClick={handleLogout} className="bg-white text-primary text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition">Logout</button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Inquiries', value: inquiries.length, icon: '📋', color: 'bg-blue-500' },
            { label: 'Destinations', value: destinations.length, icon: '🌍', color: 'bg-green-500' },
            { label: 'Packages', value: packages.length, icon: '✈️', color: 'bg-purple-500' },
            { label: 'Today', value: inquiries.filter(i => new Date(i.createdAt).toDateString() === new Date().toDateString()).length, icon: '🕐', color: 'bg-orange-500' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl p-5 shadow-sm flex items-center gap-3">
              <div className={`${stat.color} text-white text-xl w-11 h-11 rounded-lg flex items-center justify-center`}>{stat.icon}</div>
              <div><p className="text-2xl font-bold text-gray-800">{stat.value}</p><p className="text-xs text-gray-500">{stat.label}</p></div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition ${activeTab === tab.id ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
              {tab.icon} {tab.label}
              <span className={`text-xs px-2 py-0.5 rounded-full ${activeTab === tab.id ? 'bg-white/20' : 'bg-gray-200'}`}>{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Inquiries Tab */}
        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b flex flex-col sm:flex-row gap-4 justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">Customer Inquiries</h2>
              <input type="text" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            {loading ? <div className="text-center py-16 text-gray-400">⏳ Loading...</div> :
              filtered.length === 0 ? <div className="text-center py-16 text-gray-400">📭 No inquiries found</div> : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                      <tr>{['#', 'Name', 'Email', 'Phone', 'Destination', 'Date', 'Actions'].map(h => <th key={h} className="px-5 py-3 text-left">{h}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filtered.map((inq, idx) => (
                        <tr key={inq._id} className="hover:bg-gray-50">
                          <td className="px-5 py-4 text-gray-400">{idx + 1}</td>
                          <td className="px-5 py-4 font-medium text-gray-800">{inq.fullName}</td>
                          <td className="px-5 py-4 text-gray-600">{inq.email}</td>
                          <td className="px-5 py-4 text-gray-600">{inq.phone}</td>
                          <td className="px-5 py-4"><span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">{inq.destination}</span></td>
                          <td className="px-5 py-4 text-gray-500 text-xs">{formatDate(inq.createdAt)}</td>
                          <td className="px-5 py-4">
                            <div className="flex gap-2">
                              <button onClick={() => setSelected(inq)} className="bg-blue-50 text-blue-600 text-xs px-3 py-1.5 rounded-lg hover:bg-blue-100">View</button>
                              <button onClick={() => handleDeleteInquiry(inq._id)} disabled={deleting === inq._id} className="bg-red-50 text-red-600 text-xs px-3 py-1.5 rounded-lg hover:bg-red-100 disabled:opacity-50">{deleting === inq._id ? '...' : 'Delete'}</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
          </div>
        )}

        {/* Destinations Tab */}
        {activeTab === 'destinations' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">Destinations</h2>
              <p className="text-sm text-gray-500">Managed via MongoDB seed data</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
              {destinations.map(d => (
                <div key={d._id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition">
                  <img src={d.image} alt={d.name} className="w-full h-36 object-cover" />
                  <div className="p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-gray-800">{d.name}</p>
                        <p className="text-xs text-gray-500">📍 {d.country} · {d.category}</p>
                        <p className="text-xs text-primary font-semibold mt-1">From ${d.priceFrom?.toLocaleString()} · ⭐ {d.rating}</p>
                      </div>
                      <button onClick={() => handleDeleteDest(d._id)} disabled={deleting === d._id}
                        className="bg-red-50 text-red-500 text-xs px-2 py-1 rounded-lg hover:bg-red-100 disabled:opacity-50">{deleting === d._id ? '...' : '🗑️'}</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Packages Tab */}
        {activeTab === 'packages' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">Travel Packages</h2>
              <p className="text-sm text-gray-500">Managed via MongoDB seed data</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
              {packages.map(pkg => (
                <div key={pkg._id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition">
                  <img src={pkg.image} alt={pkg.name} className="w-full h-36 object-cover" />
                  <div className="p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-gray-800">{pkg.name}</p>
                        <p className="text-xs text-gray-500">📍 {pkg.destination} · ⏱ {pkg.duration}</p>
                        <p className="text-xs text-primary font-semibold mt-1">${pkg.price?.toLocaleString()} {pkg.badge && <span className="ml-1 text-orange-500">· {pkg.badge}</span>}</p>
                      </div>
                      <button onClick={() => handleDeletePkg(pkg._id)} disabled={deleting === pkg._id}
                        className="bg-red-50 text-red-500 text-xs px-2 py-1 rounded-lg hover:bg-red-100 disabled:opacity-50">{deleting === pkg._id ? '...' : '🗑️'}</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Inquiry Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8">
            <div className="flex justify-between items-start mb-5">
              <h3 className="text-xl font-bold">Inquiry Details</h3>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
            </div>
            <div className="space-y-3">
              {[['👤', 'Name', selected.fullName], ['✉️', 'Email', selected.email], ['📞', 'Phone', selected.phone], ['📍', 'Destination', selected.destination], ['🕐', 'Date', formatDate(selected.createdAt)]].map(([icon, label, value]) => (
                <div key={label} className="flex gap-3 bg-gray-50 rounded-lg p-3">
                  <span>{icon}</span><div><p className="text-xs text-gray-500">{label}</p><p className="text-sm font-medium">{value}</p></div>
                </div>
              ))}
              <div className="bg-gray-50 rounded-lg p-3"><p className="text-xs text-gray-500 mb-1">💬 Message</p><p className="text-sm leading-relaxed">{selected.message}</p></div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => handleDeleteInquiry(selected._id)} className="flex-1 bg-red-50 text-red-600 py-2.5 rounded-lg font-semibold text-sm hover:bg-red-100">Delete</button>
              <button onClick={() => setSelected(null)} className="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-lg font-semibold text-sm hover:bg-gray-200">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
