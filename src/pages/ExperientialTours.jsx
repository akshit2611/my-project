import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const experientialTours = [
  {
    id: 1,
    title: 'Rajasthan Cultural Immersion',
    city: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    price: 13000,
    description: 'Experience Rajasthan’s vibrant culture, food, and traditions.',
    image: 'https://heritagerajasthantourism.com/images/package1.jpg'
  },
  {
    id: 2,
    title: 'Goa Culinary Tour',
    city: 'Goa',
    state: 'Goa',
    country: 'India',
    price: 14000,
    description: 'Taste the best of Goan cuisine with local chefs and food walks.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0t8CTEFhDFBHag6sqKiwTklIt2q_6RnUSCw&s'
  },
  {
    id: 3,
    title: 'Kerala Nature Retreat',
    city: 'Munnar',
    state: 'Kerala',
    country: 'India',
    price: 15000,
    description: 'Immerse in Kerala’s natural beauty with guided treks and eco-stays.',
    image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/0a/04/bc/96.jpg'
  },
  {
    id: 4,
    title: 'Delhi Heritage Walk',
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    price: 12000,
    description: 'Walk through Delhi’s heritage sites and learn from local historians.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyAtd91Ybs4ygzQLnMwOSo0DBh2xO4rsmQDw&s'
  },
  {
    id: 5,
    title: 'Paris Art & Wine',
    city: 'Paris',
    state: '-',
    country: 'France',
    price: 35000,
    description: 'Art and wine tour in Paris with museum visits and tastings.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4dtuN8ePpLTKmFvKw1U5xKHKRxGTuwuQjjQ&s'
  },
  {
    id: 6,
    title: 'Tokyo Food Experience',
    city: 'Tokyo',
    country: 'Japan',
    price: 37000,
    description: 'Taste Tokyo’s best food with local guides and cooking classes.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 7,
    title: 'Sydney Surf & Culture',
    city: 'Sydney',
    state: 'NSW',
    country: 'Australia',
    price: 34000,
    description: 'Surf lessons and cultural experiences in Sydney.',
    image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 8,
    title: 'Dubai Desert Life',
    city: 'Dubai',
    country: 'UAE',
    price: 36000,
    description: 'Experience Dubai’s desert life with local Bedouins.',
    image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/12/33/07/26.jpg'
  },
  {
    id: 9,
    title: 'London Theatre & Food',
    city: 'London',
    country: 'UK',
    price: 39000,
    description: 'London’s best theatre shows and food tours.',
    image: 'https://d3dqioy2sca31t.cloudfront.net/Projects/cms/production/000/014/456/slideshow/4c5b71b9fc5d53e64e19dd1bf2b8210c/london-tour-tower-bridge-dusk-2015.jpg'
  },
  {
    id: 10,
    title: 'New York Jazz & Food',
    city: 'New York',
    state: 'NY',
    country: 'USA',
    price: 41000,
    description: 'Jazz clubs and food experiences in New York.',
    image: 'https://d3r8gwkgo0io6y.cloudfront.net/upload/U2/statue-of-liberty-2.jpg'
  },
  {
    id: 11,
    title: 'Rome History & Cuisine',
    city: 'Rome',
    country: 'Italy',
    price: 38000,
    description: 'Rome’s history and cuisine with local experts.',
    image: 'https://d3dqioy2sca31t.cloudfront.net/Projects/cms/production/000/023/736/slideshow/57e04b71f317274083f7af6ee1d77c34/london-tour-big-ben-westminster-sunset.jpg'
  },
  {
    id: 12,
    title: 'Bangkok Street Food',
    city: 'Bangkok',
    country: 'Thailand',
    price: 32000,
    description: 'Bangkok’s best street food and night markets.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu9aaVI8leEbbAFukelTmVHYsNeQvSrnVNMg&s'
  },
  {
    id: 13,
    title: 'Berlin Art & History',
    city: 'Berlin',
    country: 'Germany',
    price: 35000,
    description: 'Berlin’s art galleries and history tours.',
    image: 'https://a.travel-assets.com/findyours-php/viewfinder/images/res70/99000/99831-Berlin.jpg'
  },
  {
    id: 14,
    title: 'Zurich Nature & Food',
    city: 'Zurich',
    country: 'Switzerland',
    price: 33000,
    description: 'Nature walks and food experiences in Zurich.',
    image: 'https://www.rayburntours.com/wp-content/uploads/2019/06/Berlin-blog-banner.jpg'
  },
  {
    id: 15,
    title: 'Cape Town Wine & Safari',
    city: 'Cape Town',
    country: 'South Africa',
    price: 35000,
    description: 'Wine tasting and safari adventure in Cape Town.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcrjVePLh9s55HL3gm9bsq3qOmHC5NSLdeXg&s'
  },
  {
    id: 16,
    title: 'Toronto Food & Culture',
    city: 'Toronto',
    state: 'Ontario',
    country: 'Canada',
    price: 37000,
    description: 'Toronto’s food and culture with local guides.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 17,
    title: 'San Francisco Art & Tech',
    city: 'San Francisco',
    state: 'CA',
    country: 'USA',
    price: 39000,
    description: 'San Francisco’s art and tech experiences.',
    image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 18,
    title: 'Hong Kong Food Walk',
    city: 'Hong Kong',
    country: 'China',
    price: 36000,
    description: 'Food walk and local experiences in Hong Kong.',
    image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 19,
    title: 'Singapore Nature & Food',
    city: 'Singapore',
    state: '-',
    country: 'Singapore',
    price: 35000,
    description: 'Nature walks and food tours in Singapore.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjCo1tN8YoM_RPAlZJ3ZL0hUJNfd9SuYm5Ww&s'
  },
  {
    id: 20,
    title: 'Dubai Culture & Cuisine',
    city: 'Dubai',
    country: 'UAE',
    price: 34000,
    description: 'Dubai’s culture and cuisine with local experts.',
    image: 'https://gtholidays-in-files.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/11/04180714/usa-tour-package-from-india.jpg'
  }
];

const ExperientialTours = () => {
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
  const navigate = useNavigate();

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedTour(null);
  };

  const totalPrice = selectedTour ? (selectedTour.price * persons * days + rooms * 2000) : 0;

  return (
  <div className="min-h-screen bg-slate-300 text-gray-800 p-8">
      <h1 className="text-4xl font-bold mb-16 mt-7 text-purple-700 text-center">Experiential Tours</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {experientialTours.map(tour => (
          <div key={tour.id} className="bg-teal-400 rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <img src={tour.image} alt={tour.title} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-bold text-cyan-800 ">{tour.title}</h2>
              <p className="text-red-800 mb-2">{tour.city}, {tour.state}, {tour.country}</p>
              <p className="text-blue-800 font-bold mb-2">₹{tour.price}</p>
              <button className="bg-cyan-700 hover:bg-blue-700 text-zinc-200 font-bold py-2 px-4 rounded" onClick={() => handleTourClick(tour)}>View Details</button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col md:flex-row gap-4 justify-center mt-8">
        <button onClick={() => navigate('/corporate-tours')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-lg transition-all duration-300">Go to Corporate Tours</button>
        <button onClick={() => navigate('/mystery-tours')} className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg shadow-lg transition-all duration-300">Go to Mystery Tours</button>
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
                  <span className="font-semibold text-blue-300">Amenities:</span> Local guide, cultural experiences, meals, transport
                </div>
                <div className="mb-2">
                  <span className="font-semibold text-blue-300">Highlights:</span> Immersive, authentic, educational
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

export default ExperientialTours;
