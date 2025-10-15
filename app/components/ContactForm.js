'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus('sent');
        setFormData({ name: '', email: '', phone: '', date: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-6">
        <label className="block mb-2 font-light tracking-wider uppercase text-sm">Your Name</label>
        <input 
          type="text" 
          name="name" 
          value={formData.name}
          onChange={handleChange}
          required 
          className="w-full p-4 border border-[#ddd] text-base transition-colors focus:outline-none focus:border-[#d4af37]"
        />
      </div>
      <div className="mb-6">
        <label className="block mb-2 font-light tracking-wider uppercase text-sm">Email Address</label>
        <input 
          type="email" 
          name="email" 
          value={formData.email}
          onChange={handleChange}
          required 
          className="w-full p-4 border border-[#ddd] text-base transition-colors focus:outline-none focus:border-[#d4af37]"
        />
      </div>
      <div className="mb-6">
        <label className="block mb-2 font-light tracking-wider uppercase text-sm">Phone Number</label>
        <input 
          type="tel" 
          name="phone" 
          value={formData.phone}
          onChange={handleChange}
          required 
          className="w-full p-4 border border-[#ddd] text-base transition-colors focus:outline-none focus:border-[#d4af37]"
        />
      </div>
      <div className="mb-6">
        <label className="block mb-2 font-light tracking-wider uppercase text-sm">Wedding Date</label>
        <input 
          type="date" 
          name="date" 
          value={formData.date}
          onChange={handleChange}
          className="w-full p-4 border border-[#ddd] text-base transition-colors focus:outline-none focus:border-[#d4af37]"
        />
      </div>
      <div className="mb-6">
        <label className="block mb-2 font-light tracking-wider uppercase text-sm">Your Message</label>
        <textarea 
          name="message" 
          value={formData.message}
          onChange={handleChange}
          required 
          className="w-full p-4 border border-[#ddd] text-base min-h-[150px] resize-y transition-colors focus:outline-none focus:border-[#d4af37]"
        ></textarea>
      </div>
      <button type="submit" className="w-full p-4 bg-[#d4af37] text-white border-none cursor-pointer tracking-[2px] uppercase text-sm transition-all hover:bg-[#1a1a1a]">
        {status === 'sending' ? 'Sending...' : 'Send Message'}
      </button>

      {status === 'sent' && <p className="mt-4 text-green-600">Message sent — we will contact you soon.</p>}
      {status === 'error' && <p className="mt-4 text-red-600">Error sending message. Try again later.</p>}
    </form>
  );
}
