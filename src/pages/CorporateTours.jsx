import React, { useState } from 'react';

const corporateTours = [
  {
    id: 1,
    title: 'Mumbai Corporate Retreat',
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    price: 12000,
    description: 'Luxury corporate retreat in Mumbai with team-building activities and 5-star stay.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    title: 'Delhi Business Summit',
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    price: 15000,
    description: 'Business summit and networking event in Delhi for corporate teams.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    title: 'Bangalore Tech Offsite',
    city: 'Bangalore',
    state: 'Karnataka',
    country: 'India',
    price: 18000,
    description: 'Tech offsite in Bangalore with workshops and innovation sessions.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    title: 'Goa Incentive Trip',
    city: 'Goa',
    state: 'Goa',
    country: 'India',
    price: 20000,
    description: 'Reward your team with a fun-filled incentive trip to Goa.',
    image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 5,
    title: 'Singapore Corporate Experience',
    city: 'Singapore',
    state: '-',
    country: 'Singapore',
    price: 35000,
    description: 'International corporate experience in Singapore with city tours and business networking.',
    image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 6,
    title: 'Dubai Leadership Summit',
    city: 'Dubai',
    state: '-',
    country: 'UAE',
    price: 40000,
    description: 'Leadership summit in Dubai with luxury stay and desert safari.',
    image: 'https://images.unsplash.com/photo-1465101178521-c1a4c8a0f8f9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 7,
    title: 'London Business Tour',
    city: 'London',
    state: '-',
    country: 'UK',
    price: 50000,
    description: 'Business tour in London with company visits and sightseeing.',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 8,
    title: 'New York Corporate Week',
    city: 'New York',
    state: 'NY',
    country: 'USA',
    price: 60000,
    description: 'Corporate week in New York with networking and Broadway shows.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 9,
    title: 'Paris Executive Retreat',
    city: 'Paris',
    state: '-',
    country: 'France',
    price: 55000,
    description: 'Executive retreat in Paris with luxury stay and city tours.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 10,
    title: 'Sydney Team Building',
    city: 'Sydney',
    state: 'NSW',
    country: 'Australia',
    price: 48000,
    description: 'Team building activities and beach fun in Sydney.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 11,
    title: 'Tokyo Innovation Tour',
    city: 'Tokyo',
    state: '-',
    country: 'Japan',
    price: 52000,
    description: 'Innovation tour in Tokyo with tech company visits.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 12,
    title: 'Cape Town Corporate Adventure',
    city: 'Cape Town',
    state: '-',
    country: 'South Africa',
    price: 47000,
    description: 'Corporate adventure in Cape Town with safaris and team activities.',
    image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 13,
    title: 'Toronto Business Retreat',
    city: 'Toronto',
    state: 'Ontario',
    country: 'Canada',
    price: 49000,
    description: 'Business retreat in Toronto with city tours and workshops.',
    image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 14,
    title: 'Bangkok Corporate Escape',
    city: 'Bangkok',
    state: '-',
    country: 'Thailand',
    price: 42000,
    description: 'Corporate escape in Bangkok with cultural experiences.',
    image: 'https://images.unsplash.com/photo-1465101178521-c1a4c8a0f8f9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 15,
    title: 'Berlin Business Experience',
    city: 'Berlin',
    state: '-',
    country: 'Germany',
    price: 51000,
    description: 'Business experience in Berlin with company visits and sightseeing.',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 16,
    title: 'Dubai Expo Corporate Tour',
    city: 'Dubai',
    state: '-',
    country: 'UAE',
    price: 43000,
    description: 'Corporate tour during Dubai Expo with exclusive access.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 17,
    title: 'San Francisco Tech Retreat',
    city: 'San Francisco',
    state: 'CA',
    country: 'USA',
    price: 57000,
    description: 'Tech retreat in San Francisco with Silicon Valley visits.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 18,
    title: 'Zurich Corporate Summit',
    city: 'Zurich',
    state: '-',
    country: 'Switzerland',
    price: 53000,
    description: 'Corporate summit in Zurich with luxury stay.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 19,
    title: 'Rome Executive Tour',
    city: 'Rome',
    state: '-',
    country: 'Italy',
    price: 56000,
    description: 'Executive tour in Rome with cultural experiences.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 20,
    title: 'Hong Kong Business Adventure',
    city: 'Hong Kong',
    state: '-',
    country: 'China',
    price: 54000,
    description: 'Business adventure in Hong Kong with city tours and networking.',
    image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=600&q=80'
  }
];

const CorporateTours = () => {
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
  <div className="min-h-screen bg-slate-300 text-gray-800 p-8">
      <h1 className="text-4xl font-bold mb-16 mt-8 text-purple-700 text-center">Corporate Tours</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {corporateTours.map(tour => (
          <div key={tour.id} className="bg-teal-300 rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <img src={tour.image} alt={tour.title} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-bold text-blue-700">{tour.title}</h2>
              <p className="text-red-600 mb-2">{tour.city}, {tour.state}, {tour.country}</p>
              <p className="text-purple-600 mb-2 font-bold">₹{tour.price}</p>
              <button className="bg-blue-500 hover:bg-blue-700 text-slate-200 font-bold py-2 px-4 rounded" onClick={() => handleTourClick(tour)}>View Details</button>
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
              
              <p className="text-zinc-200 mb-4 break-words">{selectedTour.description}</p>
              <form className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="mb-2">
                  <label className="block text-blue-300 mb-1">Number of Persons</label>
                  <input type="number" min={1} value={persons} onChange={e => setPersons(Number(e.target.value))} className="w-full p-2 rounded bg-gray-100 text-gray-700 border border-gray-300" />
                </div>
                <div className="mb-2">
                  <label className="block text-blue-300 mb-1">Number of Rooms</label>
                  <input type="number" min={1} value={rooms} onChange={e => setRooms(Number(e.target.value))} className="w-full p-2 rounded bg-gray-100 text-gray-700 border border-gray-300" />
                </div>
                <div className="mb-2">
                  <label className="block text-blue-300 mb-1">Number of Days</label>
                  <input type="number" min={1} value={days} onChange={e => setDays(Number(e.target.value))} className="w-full p-2 rounded bg-gray-100 text-gray-700 border border-gray-300" />
                </div>
              </form>
              <p className="text-green-400 font-bold mb-4 text-lg">Total Price: ₹{totalPrice}</p>
              <div className="flex gap-4">
                <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 w-full rounded-lg text-lg shadow-lg" style={{flex:1}}>Confirm Booking</button>
                <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 w-full rounded-lg text-lg shadow-lg" style={{flex:1}} onClick={handleCloseModal}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CorporateTours;
