const Home = () => (
  <div className="animate-fade-in">
    <section className="relative bg-gray-900 text-white py-24 px-6 overflow-hidden">
      {/* Background Image Overlay */}
      <img 
        src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80" 
        className="absolute inset-0 w-full h-full object-cover opacity-20"
        alt="Background"
      />
      
      <div className="relative max-w-7xl mx-auto text-center lg:text-left flex flex-col lg:flex-row items-center justify-between">
        <div className="lg:w-1/2">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Modernizing <span className="text-blue-400">ABC Company</span>
          </h1>
          <p className="text-lg mb-8 text-gray-300">
            We are transforming the digital landscape of Nyanza with cutting-edge ReactJS and Tailwind CSS solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-bold transition">Get Started</button>
            <button className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-lg font-bold transition">Contact Us</button>
          </div>
        </div>
        <div className="mt-12 lg:mt-0 lg:w-1/2 flex justify-center">
          <img 
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80" 
            alt="Coding Laptop" 
            className="rounded-xl shadow-2xl border-4 border-blue-500/30 w-full max-w-md"
          />
        </div>
      </div>
    </section>
  </div>
);

export default Home;