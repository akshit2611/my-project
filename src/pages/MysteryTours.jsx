import React, { useState } from 'react';

const mysteryTours = [
  {
    id: 1,
    title: 'Goa Secret Beach Adventure',
    city: 'Goa',
    state: 'Goa',
    country: 'India',
    price: 9000,
    description: 'Discover hidden beaches and secret spots in Goa with local guides.',
    image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    title: 'Jaipur Mystery Palace Tour',
    city: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    price: 11000,
    description: 'Explore mysterious palaces and stories in Jaipur.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    title: 'Kerala Backwater Mystery',
    city: 'Alleppey',
    state: 'Kerala',
    country: 'India',
    price: 9500,
    description: 'Uncover the secrets of Kerala’s backwaters with a surprise itinerary.',
    image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    title: 'Shimla Hidden Trails',
    city: 'Shimla',
    state: 'Himachal Pradesh',
    country: 'India',
    price: 10500,
    description: 'Walk the hidden trails of Shimla and discover its mysteries.',
    image: 'https://images.unsplash.com/photo-1465101178521-c1a4c8a0f8f9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 5,
    title: 'London Underground Mystery',
    city: 'London',
    state: '-',
    country: 'UK',
    price: 25000,
    description: 'Explore the secrets of London’s underground and historic sites.',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 6,
    title: 'New York Secret Spots',
    city: 'New York',
    state: 'NY',
    country: 'USA',
    price: 27000,
    description: 'Find the hidden gems of New York City with a local expert.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 7,
    title: 'Paris Mystery Walk',
    city: 'Paris',
    state: '-',
    country: 'France',
    price: 23000,
    description: 'A mysterious walk through Paris’s secret alleys and stories.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 8,
    title: 'Tokyo Night Mystery',
    city: 'Tokyo',
    state: '-',
    country: 'Japan',
    price: 26000,
    description: 'Experience Tokyo’s mysterious nightlife and hidden bars.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 9,
    title: 'Sydney Secret Beaches',
    city: 'Sydney',
    state: 'NSW',
    country: 'Australia',
    price: 22000,
    description: 'Discover Sydney’s secret beaches and coves.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 10,
    title: 'Dubai Desert Mystery',
    city: 'Dubai',
    state: '-',
    country: 'UAE',
    price: 24000,
    description: 'Unravel the mysteries of Dubai’s desert with a surprise adventure.',
    image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 11,
    title: 'Rome Secret History',
    city: 'Rome',
    state: '-',
    country: 'Italy',
    price: 21000,
    description: 'Explore Rome’s secret history and underground sites.',
    image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 12,
    title: 'Bangkok Night Mystery',
    city: 'Bangkok',
    state: '-',
    country: 'Thailand',
    price: 20000,
    description: 'Bangkok’s mysterious nightlife and hidden temples.',
    image: 'https://images.unsplash.com/photo-1465101178521-c1a4c8a0f8f9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 13,
    title: 'Berlin Secret Tour',
    city: 'Berlin',
    state: '-',
    country: 'Germany',
    price: 21500,
    description: 'Berlin’s secret history and underground tours.',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 14,
    title: 'Zurich Mystery Walk',
    city: 'Zurich',
    state: '-',
    country: 'Switzerland',
    price: 22500,
    description: 'A mysterious walk through Zurich’s old town.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 15,
    title: 'Cape Town Secret Safari',
    city: 'Cape Town',
    state: '-',
    country: 'South Africa',
    price: 23500,
    description: 'Secret safari adventure in Cape Town.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 16,
    title: 'Toronto Mystery Night',
    city: 'Toronto',
    state: 'Ontario',
    country: 'Canada',
    price: 25000,
    description: 'Toronto’s mysterious nightlife and secret bars.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 17,
    title: 'San Francisco Secret Tech',
    city: 'San Francisco',
    state: 'CA',
    country: 'USA',
    price: 27000,
    description: 'Discover San Francisco’s secret tech spots and innovation hubs.',
    image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 18,
    title: 'Hong Kong Mystery Adventure',
    city: 'Hong Kong',
    state: '-',
    country: 'China',
    price: 26000,
    description: 'Adventure through Hong Kong’s mysterious sites.',
    image: 'https://images.unsplash.com/photo-1465101178521-c1a4c8a0f8f9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 19,
    title: 'Singapore Secret Gardens',
    city: 'Singapore',
    state: '-',
    country: 'Singapore',
    price: 25500,
    description: 'Explore Singapore’s secret gardens and parks.',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 20,
    title: 'Dubai Night Mystery',
    city: 'Dubai',
    state: '-',
    country: 'UAE',
    price: 24500,
    description: 'Dubai’s mysterious night adventure and desert secrets.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80'
  }
];

const MysteryTours = () => {
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);
  const [selectedTour, setSelectedTour] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [persons, setPersons] = useState(1);
  const [rooms, setRooms] = useState(1);
  const [days, setDays] = useState(1);
  const [requirements, setRequirements] = useState('');

  const handleTourClick = (tour) => {
    setSelectedTour(tour);
    setShowModal(true);
    setPersons(1);
    setRooms(1);
    setDays(1);
    setRequirements('');
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedTour(null);
  };

  const totalPrice = selectedTour ? (selectedTour.price * persons * days + rooms * 2000) : 0;

  return (
  <div className="min-h-screen bg-white text-gray-800 p-8">
      <h1 className="text-4xl font-bold mb-8 text-purple-500 text-center">Mystery Tours</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {mysteryTours.map(tour => (
          <div key={tour.id} className="bg-slate-600 rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
            <img src={tour.image} alt={tour.title} className="w-full h-40 object-cover rounded-t-2xl shadow-lg" />
            <div className="p-6">
              <h2 className="text-xl font-bold text-blue-400 mb-2">{tour.title}</h2>
              <p className="text-zinc-200 mb-2">{tour.city}, {tour.state}, {tour.country}</p>
              <p className="text-zinc-200 mb-2">Base Price: <span className="font-bold">₹{tour.price}</span> /person/day</p>
              <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg w-full mt-2 text-sm md:text-base" onClick={() => handleTourClick(tour)}>View Details</button>
            </div>
          </div>
        ))}
      </div>
      {showModal && selectedTour && (
  <div className="fixed inset-0 bg-zinc-600 bg-opacity-80 flex items-center justify-center z-50" style={{overflowY: 'auto'}} onClick={handleCloseModal}>
          <div className="bg-slate-600 p-0 rounded-2xl shadow-2xl w-full max-w-2xl md:max-w-xl relative mx-4 my-8 border border-gray-200" style={{maxHeight: '90vh', overflowY: 'auto'}} onClick={e => e.stopPropagation()}>
            <button className="absolute top-4 right-4 text-gray-700 text-2xl bg-red-400 rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-300 z-10" onClick={handleCloseModal}>×</button>
            <img src={selectedTour.image} alt={selectedTour.title} className="rounded-t-2xl w-full h-64 object-cover shadow-lg" />
            <div className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-blue-400 mb-2 leading-tight break-words">{selectedTour.title}</h2>
              <p className="text-zinc-200 mb-2 text-base md:text-lg">{selectedTour.city}, {selectedTour.state}, {selectedTour.country}</p>
              <p className="text-zinc-200 mb-2">Base Price: <span className="font-bold">₹{selectedTour.price}</span> /person/day</p>
              <div className="mb-2">
                <span className="font-semibold text-blue-300">Amenities:</span> Local guide, surprise activities, meals, transport
              </div>
              <div className="mb-2">
                <span className="font-semibold text-blue-300">Highlights:</span> Secret locations, adventure, unique experiences
              </div>
              <p className="text-zinc-200 mb-4 break-words">{selectedTour.description}</p>
              <form className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="mb-2">
                  <label className="block text-blue-300 mb-1">Number of Persons</label>
                  <input type="number" min={1} value={persons} onChange={e => setPersons(Number(e.target.value))} className="w-full p-2 rounded bg-white text-gray-700 text-sm md:text-base border border-gray-300" />
                </div>
                <div className="mb-2">
                  <label className="block text-blue-300 mb-1">Number of Rooms</label>
                  <input type="number" min={1} value={rooms} onChange={e => setRooms(Number(e.target.value))} className="w-full p-2 rounded bg-white text-gray-700 text-sm md:text-base border border-gray-300" />
                </div>
                <div className="mb-2">
                  <label className="block text-blue-300 mb-1">Number of Days</label>
                  <input type="number" min={1} value={days} onChange={e => setDays(Number(e.target.value))} className="w-full p-2 rounded bg-white text-gray-700 text-sm md:text-base border border-gray-300" />
                </div>
              </form>
              <p className="text-green-400 font-bold mb-4 text-base md:text-lg">Total Price: ₹{totalPrice}</p>
              <div className="flex gap-2 md:gap-4">
                <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 md:py-3 w-full rounded-lg text-sm md:text-lg shadow-lg" style={{flex:1}}>Confirm Booking</button>
                <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 md:py-3 w-full rounded-lg text-sm md:text-lg shadow-lg" style={{flex:1}} onClick={handleCloseModal}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MysteryTours;
