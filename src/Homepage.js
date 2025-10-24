import React, { useEffect } from 'react'; 
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import ScrollRevealImage from './ScrollRevealImage'; // make sure this exists

function Homepage() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const featuredArt = [
    { id: 1, title: 'Hozier', price: '10000', images: ['https://picsum.photos/400/300?random=22'], description: 'Oil painting of an enchanted forest.' },
    { id: 2, title: 'Blue Tokai', price: '8000', images: ['https://picsum.photos/400/300?random=23'], description: 'Abstract cityscape.' },
    { id: 3, title: 'Nakey Woman', price: '7900', images: ['https://picsum.photos/400/300?random=24'], description: 'Acrylic sunset on canvas.' },
  ];

  const scrollImages = [
    '/images/scroll1.jpg',
    '/images/scroll2.jpg',
  ];

  return (
    <div className="font-sans">

      {/* Hero Section */}
      <section className="relative h-screen bg-cover bg-center" style={{ backgroundImage: "url('/images/hero.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-center text-white">
          <img src="/images/logo.png" alt="Logo" className="h-16 mb-4 animate-bounce" />
          <h1 className="text-5xl font-serif mb-6 animate-fadeIn">SHADOW SOULED</h1>
          <nav className="flex space-x-8 text-xl">
            <Link to="/" className="hover:text-red-400 transition">Home.</Link>
            <Link to="/about" className="hover:text-red-400 transition">About.</Link>
            <Link to="/gallery" className="hover:text-red-400 transition">Gallery.</Link>
            <Link to="/contact" className="hover:text-red-400 transition">Contact.</Link>
          </nav>
        </div>
      </section>

      {/* Featured Art */}
      <section className="p-8 bg-gray-50">
        <h3 className="text-4xl text-center mb-8" data-aos="fade-up">Featured Art</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredArt.map(art => (
            <div key={art.id} className="relative overflow-hidden border rounded shadow-lg group" data-aos="zoom-in">
              <img src={art.images[0]} alt={art.title} className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-white opacity-0 group-hover:opacity-100 transition duration-500">
                <h4 className="text-xl font-bold">{art.title}</h4>
                <p className="text-sm">{art.description}</p>
                <p className="text-lg mt-1 font-semibold">{art.price}</p>
                <div className="mt-3 flex space-x-2">
                  <a href="https://instagram.com/shadowsouled" target="_blank" rel="noreferrer" className="px-4 py-1 bg-pink-500 rounded hover:bg-pink-600 transition">DM</a>
                  <a href="https://wa.me/+919773781479" target="_blank" rel="noreferrer" className="px-4 py-1 bg-green-500 rounded hover:bg-green-600 transition">WhatsApp</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Scroll Reveal Image 1 */}
      <ScrollRevealImage imageUrl={scrollImages[0]} containerHeight={800} fixedMiddlePercent={50} />

      {/* About Section */}
      <section className="p-12 bg-gray-100 text-center" data-aos="fade-up">
        <h3 className="text-4xl mb-6">about.</h3>
        <p className="max-w-2xl mx-auto text-gray-700 text-lg">
          I create art that speaks to your soul. Click to explore my gallery and connect with me. Each piece is crafted with passion and emotion, just for you.
        </p>
      </section>

      {/* Scroll Reveal Image 2 */}
      <ScrollRevealImage imageUrl={scrollImages[1]} containerHeight={800} fixedMiddlePercent={50} />

      {/* Contact Section */}
      <section className="p-12 bg-gray-50 text-center" data-aos="fade-up">
        <h3 className="text-4xl mb-6">contact.</h3>
        <form className="max-w-md mx-auto space-y-4">
          <input type="text" placeholder="First Name" className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-400" />
          <input type="email" placeholder="Email" className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-400" />
          <textarea placeholder="Message" className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"></textarea>
          <button type="submit" className="bg-black text-white px-6 py-3 w-full rounded hover:bg-gray-800 transition">Submit</button>
        </form>
      </section>

      {/* Social Icons */}
      <section className="p-8 text-center">
        <div className="flex justify-center space-x-6 text-3xl">
          <a href="https://facebook.com/yourpage" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition">📘</a>
          <a href="https://pinterest.com/yourprofile" target="_blank" rel="noreferrer" className="hover:text-red-600 transition">📌</a>
          <a href="https://instagram.com/shadowsouled" target="_blank" rel="noreferrer" className="hover:text-pink-500 transition">📷</a>
        </div>
      </section>

    </div>
  );
}

export default Homepage;
