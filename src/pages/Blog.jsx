
import React, { useState } from 'react';

const Blog = () => {
  const [stories, setStories] = useState([]);
  const [storyText, setStoryText] = useState('');
  const [storyName, setStoryName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (storyText.trim() && storyName.trim()) {
      setStories([{ text: storyText, name: storyName }, ...stories]);
      setStoryText('');
      setStoryName('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-300 text-gray-800 flex flex-col items-center p-8">
      <section className="w-full max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold mb-6 mt-10 text-purple-700 text-center">Travel Blog</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-pink-200 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
            <h2 className="text-xl font-bold text-blue-400 mb-2 ">Latest Articles</h2>
            <ul className="text-gray-500 text-left list-disc pl-6">
              <li>Top 10 Destinations for 2025</li>
              <li>How to Plan a Mystery Tour</li>
              <li>Corporate Travel: Tips for Teams</li>
            </ul>
          </div>
          <div className="bg-yellow-100 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
            <h2 className="text-xl font-bold text-blue-400 mb-2">Travel Tips & Guides</h2>
            <ul className="text-gray-500 text-left list-disc pl-6">
              <li>Packing Essentials for Every Trip</li>
              <li>How to Book the Best Tours</li>
              <li>Local Experiences: What to Try</li>
            </ul>
          </div>
        </div>
        {/* User Stories Section */}
        {stories.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-purple-700 mb-4 text-center">User Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stories.map((story, idx) => (
                <div key={idx} className="bg-slate-200 rounded-xl shadow-lg p-6 border border-gray-200">
                  <p className="text-lg text-gray-700 mb-2">{story.text}</p>
                  <p className="text-sm text-blue-500 font-semibold">- {story.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-purple-700 mb-4">Share Your Story</h2>
          <p className="text-lg text-zinc-500 mb-4">Have an amazing travel experience? Submit your story and get featured!</p>
          <form className="max-w-xl mx-auto bg-teal-400 rounded-xl shadow-lg p-6 border border-gray-200 flex flex-col gap-4" onSubmit={handleSubmit}>
            <textarea
              className="w-full p-3  bg-slate-200 rounded border border-blue-200 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
              rows={4}
              placeholder="Share your travel experience..."
              value={storyText}
              onChange={e => setStoryText(e.target.value)}
              required
            />
            <input
              className="w-full p-3  bg-slate-200 rounded border border-blue-200 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              placeholder="Your Name"
              value={storyName}
              onChange={e => setStoryName(e.target.value)}
              required
            />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-lg">Submit Story</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Blog;
