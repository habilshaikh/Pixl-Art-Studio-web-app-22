import fs from 'fs';
import path from 'path';
import ContactForm from './components/ContactForm';
import Image from 'next/image';

export default function WeddingHomepage() {
  const dataFile = path.join(process.cwd(), 'data', 'content.json');
  let content = null;
  try {
    const raw = fs.readFileSync(dataFile, 'utf-8');
    content = JSON.parse(raw);
  } catch (err) {
    content = null;
  }

  const hero = content?.hero || { title: 'TIMELESS MOMENTS', subtitle: 'Capturing Your Love Story Forever' };
  const portfolioItems = content?.portfolio?.items || [];
  const previewItems = portfolioItems.slice(0, 6);

  return (
    <div className="overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/98 px-[5%] py-6 flex justify-between items-center z-[1000] backdrop-blur-[10px] shadow-[0_2px_20px_rgba(0,0,0,0.05)] transition-all duration-300">
        <div className="text-2xl font-bold text-center tracking-[3px] text-[#1a1a1a]">
          <span style={{ color: '#d4af37' }}>Pixl</span> Art Studio
        </div>
        <ul className="hidden md:flex gap-12 list-none">
          <li><a href="#home" className="no-underline text-[#333] text-sm tracking-wider uppercase font-light transition-colors hover:text-[#d4af37]">Home</a></li>
          <li><a href="#about" className="no-underline text-[#333] text-sm tracking-wider uppercase font-light transition-colors hover:text-[#d4af37]">About</a></li>
          <li><a href="#services" className="no-underline text-[#333] text-sm tracking-wider uppercase font-light transition-colors hover:text-[#d4af37]">Services</a></li>
          <li><a href="/portfolio" className="no-underline text-[#333] text-sm tracking-wider uppercase font-light transition-colors hover:text-[#d4af37]">Our Work</a></li>
          <li><a href="#pricing" className="no-underline text-[#333] text-sm tracking-wider uppercase font-light transition-colors hover:text-[#d4af37]">Pricing</a></li>
          <li><a href="#contact" className="no-underline text-[#333] text-sm tracking-wider uppercase font-light transition-colors hover:text-[#d4af37]">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section with GIF background */}
      <section id="home" className="h-screen flex items-center justify-center relative mt-20">
        {/* GIF background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <Image
            src="/uploads/Princess S_.gif"
            alt="Timeless Moments Background"
            fill
            className="object-cover object-center opacity-80"
            style={{position: 'absolute', inset: 0, zIndex: 0}}
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative text-center text-white max-w-[800px] px-8 z-10">
          <h1 className="text-7xl font-light tracking-[5px] mb-4 leading-tight drop-shadow-[2px_2px_10px_rgba(0,0,0,0.7)]">
            {hero.title}
          </h1>
          <p className="text-xl tracking-[2px] font-light mb-8 drop-shadow-[1px_1px_5px_rgba(0,0,0,0.5)]">
            {hero.subtitle}
          </p>
          <a href="#contact" className="inline-block px-12 py-4 bg-[#d4af37] text-white no-underline tracking-[2px] uppercase text-sm transition-all border-2 border-[#d4af37] hover:bg-transparent hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(212,175,55,0.3)]">
            Book Your Date
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-[10%] bg-white">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl font-light tracking-[3px] mb-8 text-[#1a1a1a]">
              About Us
            </h2>
            <p className="text-lg leading-relaxed text-[#666] mb-4 font-light">
              We are passionate storytellers who believe every wedding has a unique tale to tell. With years of experience in wedding photography, we specialize in capturing genuine emotions and candid moments that you will treasure forever.
            </p>
            <p className="text-lg leading-relaxed text-[#666] mb-4 font-light">
              Our approach combines artistic vision with documentary-style photography, ensuring that every laugh, tear, and heartfelt moment is preserved in its most authentic form.
            </p>
            <p className="text-lg leading-relaxed text-[#666] font-light">
              Let us be part of your special day and create memories that will last a lifetime.
            </p>
          </div>
          <div className="h-[600px] relative overflow-hidden rounded-lg shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
            <Image
              src="/uploads/download.jpeg"
              alt="About Us Wedding Photography"
              fill
              className="object-cover object-center hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-[10%] bg-[#f5f5f5]">
        <h2 className="text-center text-5xl font-light tracking-[3px] mb-16 text-[#1a1a1a]">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-[1200px] mx-auto">
          {[
            { title: 'Wedding Day', desc: 'Full coverage of your special day from getting ready to the final dance, capturing every precious moment.', icon: '/uploads/Engagement ring.jpeg', alt: 'Ring Icon' },
            { title: 'Pre-Wedding', desc: 'Romantic pre-wedding shoots at stunning locations that tell your unique love story.', icon: '/uploads/Love.jpeg', alt: 'Couple Icon' },
            { title: 'Corporate Films', desc: 'Professional videography with cinematic editing to create your wedding film masterpiece.', icon: '/uploads/cenematic.jpeg', alt: 'Film Icon' },
            { title: 'Family Portraits', desc: 'Beautiful family photographs that capture the love and bonds between generations.', icon: '/uploads/Family Portraits.jpeg', alt: 'Family Icon' },
            { title: 'Albums', desc: 'Premium quality photo albums with custom designs and finest materials.', icon: '/uploads/Albums.jpeg', alt: 'Album Icon' },
            { title: 'Drone ', desc: 'Breathtaking aerial shots that add a unique perspective to your wedding story.', icon: '/uploads/Drone Coverage.jpeg', alt: 'Drone Icon' }
          ].map((service, idx) => (
            <div key={idx} className="bg-white p-12 text-center transition-all shadow-[0_5px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
              <div className="mb-6 flex items-center justify-center">
                <img src={service.icon} alt={service.alt} className="w-25 h-20 object-contain" />
              </div>
              <h3 className="text-xl font-normal tracking-[2px] mb-4 uppercase">{service.title}</h3>
              <p className="text-[#666] leading-relaxed font-light">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-32 px-[5%] bg-white">
        <h2 className="text-center text-5xl font-light tracking-[3px] mb-16 text-[#1a1a1a]">
          {content?.portfolio?.title || 'Our Work'}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-[1400px] mx-auto mt-12">
          {previewItems.map((item, idx) => (
            <div key={item.id || idx} className="relative overflow-hidden cursor-pointer transition-transform hover:scale-105">
              <a href={`/portfolio?category=${encodeURIComponent(item.category || 'Wedding Day')}`} className="block w-full">
                <div className="w-full h-[220px] sm:h-[260px] md:h-[320px] lg:h-[380px] bg-gray-100">
                  {item.image ? (
                    <img src={item.image} alt={item.caption || ''} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#e8d5c4] to-[#f5e6d3] flex items-center justify-center text-6xl text-[#d4af37]">📷</div>
                  )}
                </div>
                {item.caption && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black/40 text-white p-3 text-sm">{item.caption}</div>
                )}
                <div className="absolute top-3 left-3 bg-black/30 text-white px-3 py-1 text-xs rounded">{item.category || 'Wedding Day'}</div>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      {/* <section className="py-32 px-[10%] bg-[#1a1a1a] text-white">
        <h2 className="text-center text-5xl font-light tracking-[3px] mb-16 text-white">
          What Couples Say
        </h2>
        <div className="max-w-[800px] mx-auto text-center">
          <div className="p-12">
            <p className="text-2xl italic leading-relaxed mb-8 font-light">
              "They captured our wedding day perfectly. Every emotion, every moment was beautifully preserved. We couldn't have asked for a better team!"
            </p>
            <div className="text-base tracking-[2px] text-[#d4af37]">- Priya & Rahul</div>
          </div>
        </div>
      </section> */}

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-[10%] bg-white">
        <h2 className="text-center font-bold text-5xl font-light tracking-[3px] mb-16 text-[#1a1a1a]">
          Packages
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1200px] mx-auto">
          {[
            { name: 'Classic', price: '₹30,000', features: ['1 Photographer', '6 Hours Coverage', '300 Edited Photos', 'Online Gallery', 'Basic Album'], featured: false },
            { name: 'Premium', price: '₹60,000', features: ['2 Photographers', 'Full Day Coverage', '600 Edited Photos', 'Cinematic Video', 'Premium Album', 'Pre-Wedding Shoot'], featured: true },
            { name: 'Luxury', price: '₹1,20,000', features: ['3 Photographers', '2 Videographers', '1000+ Photos', '4K Cinematic Film', 'Drone Coverage', '2 Premium Albums', 'Pre & Post Wedding'], featured: false }
          ].map((pkg, idx) => (
            <div key={idx} className={`border ${pkg.featured ? 'bg-[#1a1a1a] text-white border-[#d4af37]' : 'bg-white border-[#ddd]'} p-12 text-center transition-all hover:border-[#d4af37] hover:-translate-y-2.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)]`}>
              <h3 className="text-2xl tracking-[2px] mb-4 uppercase">{pkg.name}</h3>
              <div className="text-5xl text-[#d4af37] my-8 font-light">{pkg.price}</div>
              <ul className="list-none my-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className={`py-3 ${pkg.featured ? 'border-[#333]' : 'border-[#eee]'} border-b font-light`}>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="inline-block px-12 py-4 bg-[#d4af37] text-white no-underline tracking-[2px] uppercase text-sm transition-all border-2 border-[#d4af37] hover:bg-transparent hover:text-[#d4af37]">
                Choose Package
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-[10%] bg-[#f5f5f5]">
        <h2 className="text-center text-5xl font-light tracking-[3px] mb-16 text-[#1a1a1a]">
          Get In Touch
        </h2>
        <div className="max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h3 className="text-3xl font-light mb-8 tracking-[2px]">Let us Talk About Your Wedding</h3>
            <p className="mb-8">We would love to hear about your special day and discuss how we can capture your beautiful moments.</p>
            <div className="my-8">
              <div className="flex gap-4 mb-6 items-center">
                <span className="text-2xl text-[#d4af37]">📞</span>
                <div>
                  <strong>Phone</strong><br />
                  +91 6352 353 073
                </div>
              </div>
              <div className="flex gap-4 mb-6 items-center">
                <span className="text-2xl text-[#d4af37]">✉️</span>
                <div>
                  <strong>Email</strong><br />
                  info@weddingmoments.com
                </div>
              </div>
              <div className="flex gap-4 mb-6 items-center">
                <span className="text-2xl text-[#d4af37]">📍</span>
                <div>
                  <strong>Location</strong><br />
                  Ahmedabad, Gujarat
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white p-12 shadow-[0_10px_50px_rgba(0,0,0,0.05)]">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white py-12 px-[10%] text-center">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-2xl font-light tracking-[3px] mb-4">WEDDING MOMENTS</div>
          <div className="flex justify-center gap-8 my-8">
            <a href="#" className="text-white text-2xl transition-colors hover:text-[#d4af37]">📘</a>
            <a href="#" className="text-white text-2xl transition-colors hover:text-[#d4af37]">📷</a>
            <a href="#" className="text-white text-2xl transition-colors hover:text-[#d4af37]">🎥</a>
            <a href="#" className="text-white text-2xl transition-colors hover:text-[#d4af37]">💼</a>
          </div>
          <p className="mt-8 font-light tracking-wider">&copy; 2025 Wedding Moments Photography. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}