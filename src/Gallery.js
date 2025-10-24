// src/Gallery.js
import React from "react";
import { Link } from "react-router-dom";
import { paintings } from "./paintingsData";

function Gallery() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <Link 
        to="/"
        className="inline-block mb-8 text-gray-700 hover:text-black transition text-lg font-medium"
        >
          ← Back to Homepage
        </Link>
      <h2 className="text-5xl font-serif mb-12 text-center">gallery.</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {paintings.map((painting) => (
          <Link
            key={painting.id}
            to={`/painting/${painting.id}`}
            className="relative group rounded-lg overflow-hidden shadow-lg bg-white cursor-pointer"
          >
            <img
              src={painting.images[0]}
              alt={painting.title}
              className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-center items-center text-white">
              <h3 className="text-2xl font-semibold mb-2">{painting.title}</h3>
              <p>{painting.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
