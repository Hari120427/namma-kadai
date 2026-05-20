export const ContactSection = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 px-6 py-10">

      {/* Title */}
      <h1 className="text-3xl md:text-5xl font-extrabold text-center text-blue-700 dark:text-green-500 mb-10">
        Contact Us
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
        {[
          { emoji: "📍", title: "Address", desc: "123, Main Street, Anna Nagar, Chennai - 600040" },
          { emoji: "📞", title: "Phone", desc: "+91 63838 47631" },
          { emoji: "🕐", title: "Working Hours", desc: "Mon - Sat: 8AM - 9PM\nSun: 9AM - 6PM" },
        ].map((item) => (
          <div key={item.title} className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-6 text-center shadow-md hover:scale-105 transition-transform duration-300">
            <div className="text-5xl mb-3">{item.emoji}</div>
            <h3 className="text-xl font-bold text-blue-700 dark:text-green-400 mb-2">{item.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 whitespace-pre-line">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* WhatsApp Button */}
      <div className="text-center mb-12">
        <a href="https://wa.me/916383847631" target="_blank" rel="noopener noreferrer">
          <button className="bg-green-500 text-white text-xl font-bold px-10 py-4 rounded-2xl hover:scale-105 active:scale-95 transition-transform duration-300 shadow-lg flex items-center gap-3 mx-auto">
            <span>📱</span> Chat on WhatsApp
          </button>
        </a>
      </div>

      {/* Map placeholder */}
      <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-md">
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.2!2d80.2!3d13.08!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM!5e0!3m2!1sen!2sin!4v1"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        />
      </div>

    </div>
  );
};