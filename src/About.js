import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center text-center p-8">
      <h2 className="text-5xl font-serif mb-8">about.</h2>
      <p className="max-w-2xl text-gray-700 leading-relaxed mb-6">
        Welcome to my art space — a place where imagination meets canvas.  
        Each piece I create holds emotion, stories, and shadows that connect deeply
        with the soul.  
        My art is not just visuals; it’s a reflection of passion, chaos, and calm intertwined.
      </p>
      <p className="max-w-2xl text-gray-700 leading-relaxed">
        Whether you’re a collector, a dreamer, or someone who just loves the feel of 
        raw art — I invite you to explore, feel, and find what speaks to you.
      </p>
    </div>
  );
}

export default About;
