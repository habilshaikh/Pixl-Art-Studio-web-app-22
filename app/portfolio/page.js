"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

const categories = [
  'Wedding Day',
  'Pre-Wedding',
  'Cinematic Films',
  'Family Portraits',
  'Albums',
  'Drone Coverage'
];

export default function PortfolioPage() {
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPortfolio() {
      setLoading(true);
      try {
        const res = await fetch('/api/content');
        const data = await res.json();
        setPortfolioItems(data?.portfolio?.items || []);
      } catch {
        setPortfolioItems([]);
      }
      setLoading(false);
    }
    fetchPortfolio();
  }, []);

  const filteredItems = portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white px-[5%] py-20">
      <div className="mb-8 flex justify-start">
        <Link href="/" className="inline-block px-6 py-2 bg-[#d4af37] text-white rounded-full text-sm font-medium shadow hover:bg-[#bfa22d] transition-colors">← Back to Home</Link>
      </div>
      <nav className="flex gap-6 mb-12 justify-center flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-6 py-2 rounded-full border text-sm font-medium transition-colors ${selectedCategory === cat ? 'bg-[#d4af37] text-white border-[#d4af37]' : 'bg-white text-[#333] border-[#d4af37] hover:bg-[#f5e6d3]'}`}
          >
            {cat}
          </button>
        ))}
      </nav>
      {loading ? (
        <div className="text-center text-lg text-[#999]">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-[1400px] mx-auto">
          {filteredItems.length === 0 ? (
            <div className="col-span-full text-center text-lg text-[#999]">No images in this category yet.</div>
          ) : (
            filteredItems.map((item, idx) => (
              <div key={item.id || idx} className="bg-white rounded-lg shadow-lg overflow-hidden">
                {item.image ? (
                  <img src={item.image} alt={item.caption || ''} className="w-full h-[350px] object-cover" />
                ) : (
                  <div className="w-full h-[350px] bg-gradient-to-br from-[#e8d5c4] to-[#f5e6d3] flex items-center justify-center text-6xl text-[#d4af37]">📷</div>
                )}
                {item.caption && (
                  <div className="p-4 text-[#333] text-base font-light border-t">{item.caption}</div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
