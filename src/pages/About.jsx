import React from 'react';

const About = () => (
  <div className="min-h-screen bg-slate-300 text-gray-800 flex flex-col items-center p-8">
    <section className="w-full max-w-5xl mx-auto mt-10">
      <h1 className="text-5xl font-bold mb-6 text-purple-700 text-center">About Travel with Hitesh</h1>
  <p className="max-w-3xl text-xl text-cyan-600 text-center mx-auto mb-8">
        We are passionate about creating meaningful travel experiences that connect people with cultures, communities, and themselves. Our adventures are designed to inspire, educate, and create lasting memories for every traveler.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div>
          <h2 className="text-2xl font-bold text-blue-600 mb-4">Our Mission</h2>
          <p className="text-lg text-purple-600 mb-4">To make travel accessible, memorable, and transformative for everyone. We believe in responsible tourism, cultural exchange, and personal growth through adventure.</p>
          <h2 className="text-2xl font-bold text-blue-600 mb-4">Our Story</h2>
          <p className="text-lg text-pink-600">Founded by Hitesh Sharma, our company has grown from a small group of explorers to a global travel community. We have helped thousands of travelers discover new places and themselves.</p>
        </div>
        <div className="flex items-center justify-center">
          <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" alt="About" className="rounded-xl shadow-lg w-full max-w-md" />
        </div>
      </div>
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-purple-700 mb-4 text-center">Meet Our Team</h2>
        <div className="flex flex-wrap justify-center gap-8">
          <div className="bg-slate-500 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
            
            <h3 className="text-lg font-bold text-blue-200">Hitesh Sharma</h3>
            <p className="text-yellow-400">Founder & CEO</p>
          </div>
          <div className="bg-slate-500 p-6 rounded-xl shadow-lg  flex flex-col items-center border border-gray-200">
            
            <h3 className="text-lg font-bold text-blue-200">Narendar Modi</h3>
            <p className="text-yellow-400">Head of Operations</p>
          </div>
          <div className="bg-slate-500 p-6 rounded-xl shadow-lg  flex flex-col items-center border border-gray-200">
            <h3 className="text-lg font-bold text-blue-200">Amit Shah</h3>
            <p className="text-yellow-400">Lead Guide</p>
          </div>
        </div>
      </div>
    
      <div className="mb-12 text-center">
        <h2 className="text-2xl font-bold text-purple-700 mb-4">Join Our Community</h2>
        <p className="text-lg text-orange-600 mb-4">Become a part of our travel family and start your next adventure with us!</p>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-lg">Explore Tours</button>
      </div>
    </section>
  </div>
);

export default About;
