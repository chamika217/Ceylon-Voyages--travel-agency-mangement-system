'use client';
import { useState, useEffect } from 'react';

const destinations = ['Maldives', 'Bali', 'Paris', 'Santorini', 'Tokyo', 'Sri Lanka', 'Dubai', 'Swiss Alps', 'Phuket', 'Other'];

export default function Contact() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', destination: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (d.success && d.user) {
        setUser(d.user);
        setForm(f => ({ ...f, fullName: d.user.fullName, email: d.user.email }));
      }
    });
  }, []);

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    if (!form.destination) errs.destination = 'Please select a destination';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm(f => ({ fullName: f.fullName, email: f.email, phone: '', destination: '', message: '' }));
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <section className="py-28 text-white text-center"
        style={{ backgroundImage: `linear-gradient(rgba(15,76,117,0.75), rgba(27,38,44,0.85)), url('https://images.unsplash.com/photo-1423592707957-3b212afa6733?w=1600')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-gray-200 max-w-xl mx-auto">Send us your inquiry and we will get back to you within 24 hours.</p>
      </section>

      <section className="py-20 max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">Get in Touch</h2>
            {[
              { icon: '📍', label: 'Address', value: '45 Galle Road, Colombo 03, Sri Lanka' },
              { icon: '📞', label: 'Phone', value: '+94 11 234 5678' },
              { icon: '✉️', label: 'Email', value: 'info@ceylonvoyages.com' },
              { icon: '🕐', label: 'Hours', value: 'Mon-Sat: 9AM - 6PM' },
            ].map((info) => (
              <div key={info.label} className="flex items-start gap-4 mb-5">
                <span className="text-2xl">{info.icon}</span>
                <div>
                  <p className="font-semibold text-primary text-sm">{info.label}</p>
                  <p className="text-gray-600 text-sm">{info.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-primary mb-2">Send an Inquiry</h2>
            {user && <p className="text-sm text-green-600 mb-4">👋 Hi {user.fullName}! Inquiry will be saved to your profile.</p>}

            {status === 'success' && <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-4 mb-6">✅ Thank you! Your inquiry has been submitted successfully.</div>}
            {status === 'error' && <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-6">❌ Something went wrong. Please try again.</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
                { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
                { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+94 77 123 4567' },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{field.label} *</label>
                  <input type={field.type} name={field.name} value={form[field.name]} onChange={handleChange} placeholder={field.placeholder}
                    className={`w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary ${errors[field.name] ? 'border-red-400' : 'border-gray-300'}`} />
                  {errors[field.name] && <p className="text-red-500 text-xs mt-1">{errors[field.name]}</p>}
                </div>
              ))}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Travel Destination *</label>
                <select name="destination" value={form.destination} onChange={handleChange}
                  className={`w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary ${errors.destination ? 'border-red-400' : 'border-gray-300'}`}>
                  <option value="">Select a destination</option>
                  {destinations.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
                {errors.destination && <p className="text-red-500 text-xs mt-1">{errors.destination}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows="4" placeholder="Tell us about your travel plans..."
                  className={`w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none ${errors.message ? 'border-red-400' : 'border-gray-300'}`} />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>

              <button type="submit" disabled={status === 'loading'}
                className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition disabled:opacity-60">
                {status === 'loading' ? 'Sending...' : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
