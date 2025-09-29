import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const mysteryTours = [
  {
    id: 1,
    title: 'Goa Secret Beach Adventure',
    city: 'Goa',
    state: 'Goa',
    country: 'India',
    price: 9000,
    description: 'Discover hidden beaches and secret spots in Goa with local guides.',
    image: 'https://shirdisaidhamdarshan.in/wp-content/uploads/2018/08/goa-1.jpg'
  },
  {
    id: 2,
    title: 'Jaipur Mystery Palace Tour',
    city: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    price: 11000,
    description: 'Explore mysterious palaces and stories in Jaipur.',
    image: 'https://amazemytrip.com/wp-content/uploads/2019/11/JaipurCityGuide_HawaMahal.jpg'
  },
  {
    id: 3,
    title: 'Kerala Backwater Mystery',
    city: 'Alleppey',
    state: 'Kerala',
    country: 'India',
    price: 9500,
    description: 'Uncover the secrets of Kerala’s backwaters with a surprise itinerary.',
    image: 'https://www.indiantempletour.com/wp-content/uploads/2016/08/Untitled-design109.png'
  },
  {
    id: 4,
    title: 'Shimla Hidden Trails',
    city: 'Shimla',
    state: 'Himachal Pradesh',
    country: 'India',
    price: 10500,
    description: 'Walk the hidden trails of Shimla and discover its mysteries.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8NK5QMTIGQDsxA3-G93e8iEbrr6pmRs1xvw&s'
  },
  {
    id: 5,
    title: 'London Underground Mystery',
    city: 'London',
    country: 'UK',
    price: 25000,
    description: 'Explore the secrets of London’s underground and historic sites.',
    image: "https://media.tacdn.com/media/attractions-splice-spp-674x446/09/93/6a/89.jpg"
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
    country: 'France',
    price: 23000,
    description: 'A mysterious walk through Paris’s secret alleys and stories.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 8,
    title: 'Tokyo Night Mystery',
    city: 'Tokyo',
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
    image: 'https://media1.thrillophilia.com/filestore/k3ca81rkf57ulrfxypaqfp84a423_1580296208_Sydney_Opera_House.jpg?w=400&dpr=2'
  },
  {
    id: 10,
    title: 'Dubai Desert Mystery',
    city: 'Dubai',
    country: 'UAE',
    price: 24000,
    description: 'Unravel the mysteries of Dubai’s desert with a surprise adventure.',
    image: 'https://lp-cms-production.imgix.net/2025-01/shutterstock2542346155-cropped.jpg?auto=format,compress&q=72&w=1440&h=810&fit=crop'
  },
  {
    id: 11,
    title: 'Rome Secret History',
    city: 'Rome',
    country: 'Italy',
    price: 21000,
    description: 'Explore Rome’s secret history and underground sites.',
    image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/23/53/2b/e3/caption.jpg?w=500&h=400&s=1'
  },
  {
    id: 12,
    title: 'Bangkok Night Mystery',
    city: 'Bangkok',
    country: 'Thailand',
    price: 20000,
    description: 'Bangkok’s mysterious nightlife and hidden temples.',
    image: 'https://res.klook.com/image/upload/q_85/c_fill,w_750/v1595073715/blog/uf34oifxhxnqvuwynmx1.jpg'
  },
  {
    id: 13,
    title: 'Berlin Secret Tour',
    city: 'Berlin',
    country: 'Germany',
    price: 21500,
    description: 'Berlin’s secret history and underground tours.',
    image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/0c/02/c0/65.jpg'
  },
  {
    id: 14,
    title: 'Zurich Mystery Walk',
    city: 'Zurich',
    country: 'Switzerland',
    price: 22500,
    description: 'A mysterious walk through Zurich’s old town.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 15,
    title: 'Cape Town Secret Safari',
    city: 'Cape Town',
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
    image: 'https://www.gokite.travel/wp-content/uploads/2022/06/Hong-kong-tour-packages-2_11zon-870x480.webp'
  },
  {
    id: 18,
    title: 'Hong Kong Mystery Adventure',
    city: 'Hong Kong',
    country: 'China',
    price: 26000,
    description: 'Adventure through Hong Kong’s mysterious sites.',
    image: 'https://images.chinahighlights.com/allpicture/2015/03/c5a48252bae64c11bceca34d_cut_600x550_251.jpg'
  },
  {
    id: 19,
    title: 'Singapore Secret Gardens',
    city: 'Singapore',
    country: 'Singapore',
    price: 25500,
    description: 'Explore Singapore’s secret gardens and parks.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC1yJOXPhJ5PJqbmwyVhaFAJw38Wyz9DA2RA&s'
  },
  {
    id: 20,
    title: 'Dubai Night Mystery',
    city: 'Dubai',
    country: 'UAE',
    price: 24500,
    description: 'Dubai’s mysterious night adventure and desert secrets.',
    image: 'https://www.foramworldwide.com/public/theme/dubai_assests/dubai-tour-packages.jpg'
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

  const navigate = useNavigate();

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
      <h1 className="text-4xl font-bold mb-8 text-purple-500 text-center">Mystery Tours</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {mysteryTours.map(tour => (
          <div key={tour.id} className="bg-teal-400 rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
            <img src={tour.image} alt={tour.title} className="w-full h-40 object-cover rounded-t-2xl shadow-lg" />
            <div className="p-6">
              <h2 className="text-xl font-bold text-blue-700 mb-2">{tour.title}</h2>
              <p className="text-red-600 mb-2">{tour.city}, {tour.state}, {tour.country}</p>
              <p className="text-yellow-800 mb-2">Base Price: <span className="font-bold">₹{tour.price}</span> /person/day</p>
              <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg w-full mt-2 text-sm md:text-base" onClick={() => handleTourClick(tour)}>View Details</button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col md:flex-row gap-4 justify-center mt-8">
        <button onClick={() => navigate('/corporate-tours')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-lg transition-all duration-300">Go to Corporate Tours</button>
        <button onClick={() => navigate('/experiential-tours')} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg shadow-lg transition-all duration-300">Go to Experiential Tours</button>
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
