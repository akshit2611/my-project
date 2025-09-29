import React from 'react';

const Profile = () => (
  <div className="min-h-screen bg-slate-300 text-gray-800 flex flex-col items-center p-8">
    <section className="w-full max-w-4xl mx-auto">
      <h1 className="text-5xl font-bold mb-6 text-purple-700 text-center">Your Profile</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
  <div className="bg-teal-400 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
          <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=200&q=80" alt="Profile" className="w-24 h-24 rounded-full mb-3" />
          <h2 className="text-xl font-bold text-blue-700 mb-2">Hitesh Sharma</h2>
          <p className="text-red-500 text-center">Email: akshit.26112002@gmail.com</p>
          <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">Edit Info</button>
        </div>
  <div className="bg-teal-400 p-6 rounded-xl shadow-lg flex flex-col items-center border border-gray-200">
          <h2 className="text-xl font-bold text-blue-700 mb-2">Preferences</h2>
          <ul className="text-orange-700 text-left list-disc pl-6">
            <li>Favorite Destinations: Paris, Goa, Tokyo</li>
            <li>Preferred Tour Type: Adventure, Corporate</li>
            <li>Travel Style: Luxury, Backpacking</li>
          </ul>
        </div>
      </div>
      <div className="mb-12 bg">
        <h2 className="text-2xl font-bold text-purple-700 mb-4 text-center">Booking History</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-cyan-500 rounded-xl shadow-lg border border-gray-200">
            <thead>
              <tr>
                <th className="py-2 px-4 text-blue-800">Tour</th>
                <th className="py-2 px-4 text-blue-800">Date</th>
                <th className="py-2 px-4 text-blue-800">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2 px-4 text-zinc-700">Corporate Tour - Mumbai</td>
                <td className="py-2 px-4 text-zinc-700">12 Oct 2025</td>
                <td className="py-2 px-4 text-green-800 bg-green-300">Confirmed</td>
              </tr>
              <tr>
                <td className="py-2 px-4 text-zinc-700">Mystery Tour - Goa</td>
                <td className="py-2 px-4 text-zinc-700">20 Nov 2025</td>
                <td className="py-2 px-4 text-red-500 bg-yellow-200">Pending</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
);

export default Profile;
