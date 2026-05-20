
import { useState } from "react";

const products = [
  { id: 1, name: "Tomato", price: 40, category: "Vegetables", emoji: "🍅" },
  { id: 2, name: "Carrot", price: 30, category: "Vegetables", emoji: "🥕" },
  { id: 3, name: "Spinach", price: 20, category: "Vegetables", emoji: "🥬" },
  { id: 4, name: "Milk", price: 60, category: "Dairy", emoji: "🥛" },
  { id: 5, name: "Butter", price: 55, category: "Dairy", emoji: "🧈" },
  { id: 6, name: "Cheese", price: 120, category: "Dairy", emoji: "🧀" },
  { id: 7, name: "Apple", price: 80, category: "Fruits", emoji: "🍎" },
  { id: 8, name: "Banana", price: 40, category: "Fruits", emoji: "🍌" },
  { id: 9, name: "Mango", price: 90, category: "Fruits", emoji: "🥭" },
];

const categories = ["All", "Vegetables", "Dairy", "Fruits"];

export const ProductsSection = () => {
  const [selected, setSelected] = useState("All");

  const filtered = selected === "All"
    ? products
    : products.filter((p) => p.category === selected);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 px-6 py-10">
      <h1 className="text-3xl md:text-5xl font-extrabold text-center text-blue-700 dark:text-green-500 mb-8">
        Our Products
      </h1>

      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`px-6 py-2 rounded-full font-bold text-lg transition-all duration-300 ${
              selected === cat
                ? "bg-blue-700 text-white scale-105"
                : "bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-white hover:scale-105"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-4 text-center shadow-md hover:scale-105 transition-transform duration-300"
          >
            <div className="text-6xl mb-3">{product.emoji}</div>
            <h2 className="text-lg font-bold text-gray-800 dark:text-white">
              {product.name}
            </h2>
            <p className="text-blue-700 dark:text-green-400 font-bold text-xl mt-1">
              ₹{product.price}
            </p>
            <a href="https://wa.me/916383847631" target="_blank" rel="noopener noreferrer">
              <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded-xl font-bold hover:scale-105 active:scale-95 transition-transform duration-300 w-full">
                📱 Order
              </button>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};