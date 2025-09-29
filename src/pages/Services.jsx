import React from 'react';

const Services = () => (
  <div className="min-h-screen bg-slate-300 text-gray-800 flex flex-col items-center p-8 ">
    <section className="w-full max-w-5xl mx-auto">
      <h1 className="text-5xl font-bold mb-6 text-purple-700 text-center mt-10">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
  <div className="bg-zinc-200 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
          <img src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80" alt="Private Tours" className="w-24 h-24 rounded-full mb-3" />
          <h2 className="text-xl font-bold text-blue-300 mb-2">Customised Private Tours</h2>
          <p className="text-gray-500 text-center">Personalized tours for families, friends, and solo travelers. Choose your destination, activities, and pace.</p>
        </div>
  <div className="bg-zinc-200 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
          <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=400&q=80" alt="Corporate Tours" className="w-24 h-24 rounded-full mb-3" />
          <h2 className="text-xl font-bold text-blue-300 mb-2">Corporate Travel Solutions</h2>
          <p className="text-gray-500 text-center">Team-building, offsites, and incentive trips for companies. Boost morale and productivity with unique experiences.</p>
        </div>
  <div className="bg-zinc-200 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
          <img src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=400&q=80" alt="Mystery Tours" className="w-24 h-24 rounded-full mb-3" />
          <h2 className="text-xl font-bold text-blue-300 mb-2">Adventure & Mystery Tours</h2>
          <p className="text-gray-500 text-center">Exciting tours with surprise destinations and activities. Perfect for thrill-seekers and explorers.</p>
        </div>
  <div className="bg-zinc-200 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
          <img src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=400&q=80" alt="Experiential Tours" className="w-24 h-24 rounded-full mb-3" />
          <h2 className="text-xl font-bold text-blue-300 mb-2">Experiential Tours</h2>
          <p className="text-gray-500 text-center">Immersive cultural, culinary, and nature experiences. Learn, taste, and explore like a local.</p>
        </div>
  <div className="bg-zinc-200 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
          <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" alt="Group Travel" className="w-24 h-24 rounded-full mb-3" />
          <h2 className="text-xl font-bold text-blue-300 mb-2">Group Travel Planning</h2>
          <p className="text-gray-500 text-center">Expert planning for large groups, events, and celebrations. Hassle-free coordination and support.</p>
        </div>
  <div className="bg-zinc-200 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
          <img src="https://images.unsplash.com/photo-1465101178521-c1a4c8a0f8f9?auto=format&fit=crop&w=400&q=80" alt="Local Experiences" className="w-24 h-24 rounded-full mb-3" />
          <h2 className="text-xl font-bold text-blue-300 mb-2">Local Cultural Experiences</h2>
          <p className="text-gray-500 text-center">Discover hidden gems, local traditions, and authentic flavors in every destination.</p>
        </div>
      </div>
      <div className="text-center mb-12">
        <h2 className="text-2xl font-bold text-purple-700 mb-4">Ready to plan your next trip?</h2>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-lg">Book a Service</button>
      </div>
    </section>
  </div>
);

export default Services;
