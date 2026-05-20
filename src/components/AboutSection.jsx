export const AboutSection = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 px-6 py-10">

      {/* Title */}
      <h1 className="text-3xl md:text-5xl font-extrabold text-center text-blue-700 dark:text-green-500 mb-10">
        About Us
      </h1>

      {/* Story */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <div className="text-6xl mb-4">🛍️</div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4">
          Namma Kadai — Unga Ooru Kadai!
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
          We are a family-run local grocery store serving our community for over 10 years. 
          Our mission is simple — fresh products, fair prices, and friendly service. 
          From daily vegetables to household essentials, we have everything you need!
        </p>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
        {[
          { emoji: "🚀", title: "Fast Delivery", desc: "Delivery within 5KM in under 30 minutes!" },
          { emoji: "🥬", title: "Fresh Products", desc: "Daily fresh vegetables and groceries sourced locally." },
          { emoji: "💰", title: "Best Prices", desc: "No hidden fees. Fair prices for everyone in the community." },
        ].map((item) => (
          <div key={item.title} className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-6 text-center shadow-md hover:scale-105 transition-transform duration-300">
            <div className="text-5xl mb-3">{item.emoji}</div>
            <h3 className="text-xl font-bold text-blue-700 dark:text-green-400 mb-2">{item.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Owner */}
      <div className="max-w-sm mx-auto text-center bg-gray-50 dark:bg-slate-800 rounded-2xl p-8 shadow-md">
        <div className="text-7xl mb-4">👨‍💼</div>
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Ravi Kumar</h3>
        <p className="text-blue-700 dark:text-green-400 font-bold mt-1">Founder & Owner</p>
        <p className="text-gray-600 dark:text-gray-300 mt-3">
          "Our family has been serving this community for generations. 
          We treat every customer like family!"
        </p>
      </div>

    </div>
  );
};