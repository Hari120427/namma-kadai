import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import img1 from "../assets/shop1.png";
import img2 from "../assets/shop2.png";
import img3 from "../assets/shop3.png";
import img4 from "../assets/shop4.png";

const images = [img1, img2, img3, img4];

export const Herosection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">

      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`slide-${index}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${index === current ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      <div className="absolute inset-0 bg-black/40" />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-2xl md:text-5xl font-extrabold text-white drop-shadow-lg animate-slideup">
          Trusted by Families,
        </h1>
        <h2 className="text-2xl md:text-5xl font-extrabold text-yellow-400 mt-2 drop-shadow-lg animate-slideup delay-75">
          Serving with Care Since Years
        </h2>
        <span className="inline-block animate-bounce mt-2 text-3xl">❤️</span>

        <a href="https://wa.me/916383847631" target="_blank" rel="noopener noreferrer">
          <button className="bg-green-500 text-white text-lg md:text-2xl font-bold px-6 py-3 rounded-2xl hover:scale-105 active:scale-95 transition-transform duration-300 shadow-lg mt-6 flex items-center gap-2">
            <span>📱</span> Order on WhatsApp
          </button>
        </a>

        <Link to="/products">
          <button className="bg-black/40 opacity-75 text-white text-lg md:text-2xl font-bold px-6 py-3 rounded-2xl hover:scale-105 active:scale-95 transition-transform duration-300 shadow-lg mt-4 flex items-center gap-2">
            <span>🛍️</span> View the Products
          </button>
        </Link>
      </div>

      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
        {images.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${index === current ? "bg-white w-4" : "bg-white/50 w-2"}`}
          />
        ))}
      </div>

    </div>
  );
};