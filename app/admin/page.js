 'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const SECTIONS = [
  { key: 'hero', label: 'Hero' },
  { key: 'about', label: 'About' },
  { key: 'services', label: 'Services' },
  { key: 'contact', label: 'Contact' },
  { key: 'portfolio', label: 'Portfolio' },
  { key: 'submissions', label: 'Submissions' },
];

const CATEGORIES = [
  'Wedding Day',
  'Pre-Wedding',
  'Cinematic Films',
  'Family Portraits',
  'Albums',
  'Drone Coverage'
];

function SubmissionsPanel() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/submissions')
      .then(r => r.json())
      .then(data => {
        setSubmissions(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-4">Loading submissions...</div>;
  if (!submissions.length) return <div className="p-4">No submissions yet.</div>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Message</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Received At</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {submissions.map((s, idx) => (
            <tr key={idx}>
              <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-700">{s.name}</td>
              <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-700">{s.email}</td>
              <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-700">{s.phone}</td>
              <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-700">{s.date}</td>
              <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-700">{s.message}</td>
              <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-700">{s.receivedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminDashboard() {
  const [websiteContent, setWebsiteContent] = useState(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetch('/api/content')
      .then(r => r.json())
      .then(data => setWebsiteContent(data))
      .catch(() => setWebsiteContent(null));
  }, []);

  const save = async (newContent) => {
    setStatus('Saving...');
    const res = await fetch('/api/content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newContent)
    });
    if (res.ok) {
      setWebsiteContent(newContent);
      setStatus('Saved');
      setTimeout(() => setStatus(''), 2000);
    } else {
      setStatus('Error saving');
    }
  };

  if (!websiteContent) return <div className="p-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-white shadow-sm flex flex-col py-6 px-6 sticky top-0 min-h-screen border-r">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-blue-700 tracking-wide">Admin Panel</h1>
          <div className="text-xs text-gray-500 mt-1">Manage site content</div>
        </div>
        <nav className="flex flex-col gap-3 mt-4">
          {SECTIONS.map(section => (
            <button
              key={section.key}
              onClick={() => setActiveSection(section.key)}
              className={`text-left w-full px-4 py-3 rounded-lg font-medium transition-all duration-150 flex items-center gap-3 ${activeSection === section.key ? 'bg-blue-50 text-blue-700 shadow-sm border-l-4 border-blue-200' : 'hover:bg-gray-100 text-gray-700'}`}
            >
              <span className="flex-1">{section.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Cards */}
          {activeSection === 'hero' && (
            <div className="bg-white rounded-xl shadow p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-blue-700">Hero Section</h2>
                <div className="text-sm text-green-600 font-medium">{status}</div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block mb-2 font-medium">Title</label>
                  <input className="w-full p-3 border rounded" value={websiteContent.hero.title} onChange={(e) => setWebsiteContent({ ...websiteContent, hero: { ...websiteContent.hero, title: e.target.value } })} />
                </div>
                <div>
                  <label className="block mb-2 font-medium">Subtitle</label>
                  <input className="w-full p-3 border rounded" value={websiteContent.hero.subtitle} onChange={(e) => setWebsiteContent({ ...websiteContent, hero: { ...websiteContent.hero, subtitle: e.target.value } })} />
                </div>
                <div>
                  <button className="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700" onClick={() => save(websiteContent)}>Save</button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'about' && (
            <div className="bg-white rounded-xl shadow p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-blue-700">About Section</h2>
                <div className="text-sm text-green-600 font-medium">{status}</div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block mb-2 font-medium">Title</label>
                  <input className="w-full p-3 border rounded" value={websiteContent.about.title} onChange={(e) => setWebsiteContent({ ...websiteContent, about: { ...websiteContent.about, title: e.target.value } })} />
                </div>
                <div>
                  <label className="block mb-2 font-medium">Content</label>
                  <textarea className="w-full p-3 border rounded" rows={5} value={websiteContent.about.content} onChange={(e) => setWebsiteContent({ ...websiteContent, about: { ...websiteContent.about, content: e.target.value } })} />
                </div>
                <div>
                  <button className="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700" onClick={() => save(websiteContent)}>Save</button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'services' && (
            <div className="bg-white rounded-xl shadow p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-blue-700">Services</h2>
                <div className="text-sm text-green-600 font-medium">{status}</div>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {websiteContent.services.map((s, i) => (
                  <div key={s.id} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                    <div>
                      <label className="block mb-2 font-medium">Title</label>
                      <input className="w-full p-3 border rounded" value={s.title} onChange={(e) => {
                        const newServices = websiteContent.services.slice();
                        newServices[i] = { ...newServices[i], title: e.target.value };
                        setWebsiteContent({ ...websiteContent, services: newServices });
                      }} />
                    </div>
                    <div>
                      <label className="block mb-2 font-medium">Description</label>
                      <textarea className="w-full p-3 border rounded" rows={2} value={s.desc} onChange={(e) => {
                        const newServices = websiteContent.services.slice();
                        newServices[i] = { ...newServices[i], desc: e.target.value };
                        setWebsiteContent({ ...websiteContent, services: newServices });
                      }} />
                    </div>
                  </div>
                ))}
                <div>
                  <button className="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700" onClick={() => save(websiteContent)}>Save</button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'contact' && (
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-xl font-semibold mb-6 text-blue-700">Contact Info</h2>
              <label className="block mb-2 font-medium">Email</label>
              <input className="w-full p-3 border rounded mb-4" value={websiteContent.contact.email} onChange={(e) => setWebsiteContent({ ...websiteContent, contact: { ...websiteContent.contact, email: e.target.value } })} />
              <label className="block mb-2 font-medium">Phone</label>
              <input className="w-full p-3 border rounded mb-4" value={websiteContent.contact.phone} onChange={(e) => setWebsiteContent({ ...websiteContent, contact: { ...websiteContent.contact, phone: e.target.value } })} />
              <label className="block mb-2 font-medium">Address</label>
              <textarea className="w-full p-3 border rounded mb-4" rows={2} value={websiteContent.contact.address} onChange={(e) => setWebsiteContent({ ...websiteContent, contact: { ...websiteContent.contact, address: e.target.value } })} />
              <button className="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700" onClick={() => save(websiteContent)}>Save</button>
              <span className="ml-4 text-green-600 font-medium">{status}</span>
            </div>
          )}

          {activeSection === 'portfolio' && (
            <div className="bg-white rounded-xl shadow p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-blue-700">Portfolio</h2>
                <div className="text-sm text-green-600 font-medium">{status}</div>
              </div>
              <label className="block mb-2 font-medium">Portfolio Title</label>
              <input className="w-full p-3 border rounded mb-6" value={websiteContent.portfolio?.title || ''} onChange={(e) => setWebsiteContent({ ...websiteContent, portfolio: { ...(websiteContent.portfolio || {}), title: e.target.value } })} />
              <div className="mt-4 space-y-4">
                {(websiteContent.portfolio?.items || []).map((it, idx) => (
                  <div key={it.id || idx} className="p-4 border rounded-xl bg-gray-50 mb-2">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
                      <div className="col-span-1">
                        {it.image ? (
                          <div className="w-full h-28 relative rounded overflow-hidden">
                            <Image src={it.image} alt={it.caption || ''} fill className="object-cover" />
                          </div>
                        ) : (
                          <div className="w-full h-28 bg-gray-200 rounded flex items-center justify-center text-gray-400">No image</div>
                        )}
                      </div>
                      <div className="md:col-span-3">
                        <label className="block font-medium">Image URL</label>
                        <div className="flex gap-2 mb-3">
                          <input className="w-full p-2 border rounded" value={it.image} onChange={(e) => {
                            const items = (websiteContent.portfolio?.items || []).slice();
                            items[idx] = { ...items[idx], image: e.target.value };
                            setWebsiteContent({ ...websiteContent, portfolio: { ...(websiteContent.portfolio || {}), items } });
                          }} />
                          <input type="file" accept="image/*" onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const form = new FormData();
                            form.append('file', file, file.name);
                            try {
                              const res = await fetch('/api/upload', { method: 'POST', body: form });
                              const json = await res.json();
                              if (json.ok && json.url) {
                                const items = (websiteContent.portfolio?.items || []).slice();
                                items[idx] = { ...items[idx], image: json.url };
                                setWebsiteContent({ ...websiteContent, portfolio: { ...(websiteContent.portfolio || {}), items } });
                              } else {
                                alert('Upload failed');
                              }
                            } catch (err) {
                              console.error(err);
                              alert('Upload error');
                            }
                          }} />
                        </div>
                        <label className="block font-medium">Category</label>
                        <select className="w-full p-2 border rounded mb-3" value={it.category || CATEGORIES[0]} onChange={(e) => {
                          const items = (websiteContent.portfolio?.items || []).slice();
                          items[idx] = { ...items[idx], category: e.target.value };
                          setWebsiteContent({ ...websiteContent, portfolio: { ...(websiteContent.portfolio || {}), items } });
                        }}>
                          {CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                        <label className="block font-medium">Caption</label>
                        <input className="w-full p-2 border rounded" value={it.caption} onChange={(e) => {
                          const items = (websiteContent.portfolio?.items || []).slice();
                          items[idx] = { ...items[idx], caption: e.target.value };
                          setWebsiteContent({ ...websiteContent, portfolio: { ...(websiteContent.portfolio || {}), items } });
                        }} />
                        <div className="flex gap-2 mt-3">
                          <button className="px-3 py-1 bg-red-600 text-white rounded shadow" onClick={() => {
                            const items = (websiteContent.portfolio?.items || []).filter((_, i) => i !== idx);
                            setWebsiteContent({ ...websiteContent, portfolio: { ...(websiteContent.portfolio || {}), items } });
                          }}>Remove</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <div>
                  <button className="px-4 py-2 bg-gray-200 rounded shadow" onClick={() => {
                    const items = (websiteContent.portfolio?.items || []).slice();
                    items.push({ id: Date.now(), image: '/placeholder.jpg', caption: 'New image', category: CATEGORIES[0] });
                    setWebsiteContent({ ...websiteContent, portfolio: { ...(websiteContent.portfolio || {}), items } });
                  }}>Add Image</button>
                </div>
              </div>
              <div className="mt-6">
                <button className="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700" onClick={() => save(websiteContent)}>Save</button>
              </div>
            </div>
          )}

          {activeSection === 'submissions' && (
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-xl font-semibold mb-6 text-blue-700">Contact Form Submissions</h2>
              <SubmissionsPanel />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
