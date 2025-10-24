// src/Painting.js
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { paintings } from './paintingsData';


function Painting() {
  const { id } = useParams();
  const painting = paintings.find((p) => p.id === parseInt(id));
  const [mainImage, setMainImage] = useState(painting?.images[0]);
  const [zoomed, setZoomed] = useState(false);

  if (!painting) return <p className="text-center mt-20">Painting not found</p>;

  return (
    <div className="p-8 max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
      {/* Left: Images */}
      <div className="flex flex-col flex-1 overflow-y-auto">
        <img
          src={mainImage}
          alt={painting.title}
          className={`object-contain cursor-zoom-in border rounded ${zoomed ? "scale-150" : ""} transition-transform duration-300`}
          onClick={() => setZoomed(!zoomed)}
          style={{ maxHeight: "80vh", width: "100%" }}
        />
        <div className="flex mt-4 gap-2 overflow-x-auto">
          {painting.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${painting.title} ${idx}`}
              className="w-24 h-24 object-cover border rounded cursor-pointer hover:opacity-80"
              onClick={() => setMainImage(img)}
            />
          ))}
        </div>
      </div>

      {/* Right: Details */}
      <div className="flex-1 overflow-y-auto">
        <h2 className="text-3xl font-bold mb-2">{painting.title}</h2>
        <p className="text-xl font-semibold mb-2">{painting.type}</p>
        <p className="text-lg mb-4">{painting.description}</p>
        <p className="text-2xl font-bold mb-4">{painting.price}</p>

        <div className="flex flex-wrap gap-4">
          <a
            href="https://instagram.com/yourhandle"
            target="_blank"
            rel="noreferrer"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            DM on Instagram
          </a>
          <a
            href="https://wa.me/yournumber"
            target="_blank"
            rel="noreferrer"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            WhatsApp
          </a>
        </div>

        <Link to="/gallery" className="inline-block mt-6 text-gray-700 underline">
          ← Back to Gallery
        </Link>
      </div>
    </div>
  );
}

export default Painting;
