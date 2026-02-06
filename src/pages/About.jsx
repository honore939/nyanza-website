const About = () => (
  <div className="animate-fade-in px-6 py-12 max-w-7xl mx-auto">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div>
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
          alt="Team working" 
          className="rounded-2xl shadow-xl"
        />
      </div>
      <div>
        <h2 className="text-3xl font-bold text-blue-700 mb-4">About ABC Company</h2>
        <p className="text-gray-600 mb-4 leading-relaxed">
          ABC Company is a leading software development firm located in <strong>Nyanza District, Southern Province of Rwanda</strong>. 
          We specialize in creating high-quality digital solutions that empower local and international businesses.
        </p>
        <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
          <h3 className="font-bold text-blue-800 mb-2">Our Mission</h3>
          <p className="text-sm text-gray-700">
            To drive digital transformation in the Southern Province by providing modern, 
            user-friendly, and efficient software applications.
          </p>
        </div>
        <div className="mt-6 flex gap-4">
          <div className="text-center">
            <span className="block text-2xl font-bold text-blue-600">10+</span>
            <span className="text-xs text-gray-500 uppercase">Projects</span>
          </div>
          <div className="text-center border-l border-gray-200 pl-4">
            <span className="block text-2xl font-bold text-blue-600">5+</span>
            <span className="text-xs text-gray-500 uppercase">Years Exp</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default About;