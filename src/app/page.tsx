"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 via-white to-blue-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center px-10 py-6 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-3xl font-extrabold tracking-wide text-green-700">
          MapExplorer
        </h1>
        <nav className="flex gap-8 text-lg font-medium">
          <a href="#" className="hover:text-green-600">Home</a>
          <a href="#" className="hover:text-green-600">Explore</a>
          <a href="#" className="hover:text-green-600">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20 bg-gradient-to-r from-green-100 via-white to-blue-100">
        <div className="max-w-xl">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-gray-900">
            Discover the World with <span className="text-green-700">Maps</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Navigate and explore destinations around the globe with precision,
            simplicity, and style. Our interactive maps give you the best view
            of the world.
          </p>
          <button className="px-8 py-3 bg-green-700 text-white rounded-full font-semibold text-lg shadow-lg hover:bg-green-600 transition">
            Start Exploring
          </button>
        </div>

        {/* Image Option (Map Picture) */}
        <div className="mt-10 md:mt-0">
          <img
            src="/map-home.jpg"
            alt="World Map"
            className="rounded-2xl shadow-lg w-[400px] md:w-[500px]"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-900 text-gray-400">
        © 2025 MapExplorer. All Rights Reserved.
      </footer>
    </main>
  );
}
