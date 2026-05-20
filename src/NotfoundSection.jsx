export const NotfoundSection = () => {
  return (
    <section className="bg-white dark:bg-slate-800 min-h-screen flex flex-col items-center justify-center text-center p-8">
      
      <h1 className="text-6xl font-bold text-blue-700 dark:text-green-500 mb-4">
        404
      </h1>

      <p className="text-2xl text-gray-600 dark:text-gray-300 mb-8">
        Page not found!
      </p>

      <a href="/" className="bg-blue-700 dark:bg-green-600 text-white px-8 py-3 rounded-full text-xl font-bold hover:scale-105 active:scale-95 transition-transform duration-300">
        Back to Home
      </a>

    </section>
  );
};