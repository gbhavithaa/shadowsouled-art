import React from 'react';
import { Link } from "react-router-dom";


function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-8 mb-16">
      <h2 className="text-5xl font-serif mb-8 text-center">contact.</h2>
      <p className="text-center max-w-xl mb-12 text-gray-700">
        Wanna reach out? Fill the form below or slide into my DMs on Instagram or WhatsApp. I respond fast, baby 😉
      </p>

      <form className="w-full max-w-md space-y-6 bg-white p-8 rounded shadow-lg">
        <input 
          type="text" 
          placeholder="First Name" 
          className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
        />
        <input 
          type="email" 
          placeholder="Email" 
          className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
        />
        <textarea 
          placeholder="Message" 
          className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          rows="5"
        ></textarea>
        <button 
          type="submit" 
          className="w-full bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition"
        >
          Send Message
        </button>
      </form>
      <div className="mt-6">
          <Link 
            to="/"
            className="inline-block mb-8 text-gray-700 hover:text-black transition text-lg font-medium"
            >
              ← Back to Homepage
            </Link> 
            </div>

      {/* Removed bottom social icons — handled by Footer */}
      {/*
      <div className="mt-12 flex justify-center space-x-8 text-3xl">
        <a href="https://instagram.com/shadowsouled" target="_blank" rel="noreferrer" className="hover:text-pink-500 hover:scale-110 transition">📷</a>
        <a href="https://wa.me/yournumber" target="_blank" rel="noreferrer" className="hover:text-green-500 hover:scale-110 transition">💬</a>
        <a href="mailto:youremail@example.com" className="hover:text-yellow-400 hover:scale-110 transition">✉️</a>
      </div>
      */}
    </div>
    
            
  );
}

export default Contact;
