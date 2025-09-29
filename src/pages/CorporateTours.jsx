import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const corporateTours = [
  {
    id: 1,
    title: 'Mumbai Corporate Retreat',
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    price: 12000,
    description: 'Luxury corporate retreat in Mumbai with team-building activities and 5-star stay.',
    image: 'https://www.holidaymonk.com/wp-content/uploads/2022/04/Gateway-Of-India-MUMBAI.jpg'
  },
  {
    id: 2,
    title: 'Delhi Business Summit',
    city: 'Delhi',
    country: 'India',
    price: 15000,
    description: 'Business summit and networking event in Delhi for corporate teams.',
    image: 'https://s7ap1.scene7.com/is/image/incredibleindia/red-fort-delhi1-attr-hero?qlt=82&ts=1742170492880'
  },
  {
    id: 3,
    title: 'Bangalore Tech Offsite',
    city: 'Bangalore',
    state: 'Karnataka',
    country: 'India',
    price: 18000,
    description: 'Tech offsite in Bangalore with workshops and innovation sessions.',
    image: 'https://media.istockphoto.com/id/177867966/photo/bagmane-tech-park.jpg?s=612x612&w=0&k=20&c=qkU-nQvvgv-Q7OkPu6_RovBnUZbrVT6kgfvRyUDpHfM='
  },
  {
    id: 4,
    title: 'Goa Incentive Trip',
    city: 'Goa',
    country: 'India',
    price: 20000,
    description: 'Reward your team with a fun-filled incentive trip to Goa.',
image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkK_AA3g9-6LRst4qGYE7dXXInT_me_s-O4Q&s'
  },
  {
    id: 5,
    title: 'Singapore Corporate Experience',
    city: 'Singapore',
    country: 'Singapore',
    price: 35000,
    description: 'International corporate experience in Singapore with city tours and business networking.',
image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy4aCqvNJn5peusMwv9wMWeuVW6VcMo69C3w&s'  },
  {
    id: 6,
    title: 'Dubai Leadership Summit',
    city: 'Dubai',
    country: 'UAE',
    price: 40000,
    description: 'Leadership summit in Dubai with luxury stay and desert safari.',
image: 'https://thrillarkdev.imgix.net/attractions/ED00015/abd0f149ccd2246ccc84189455f51a08.jpg?auto=true,format&fit=min&crop=faces&w=720&h=1120'  },
  {
    id: 7,
    title: 'London Business Tour',
    city: 'London',
    country: 'UK',
    price: 50000,
    description: 'Business tour in London with company visits and sightseeing.',
image: 'https://res.klook.com/images/fl_lossy.progressive,q_65/c_fill,w_1200,h_630/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/djsv57cgackwxjkftpjg/Half%20Day%20Dubai%20City%20Tour.jpg'  },
  {
    id: 8,
    title: 'New York Corporate Week',
    city: 'New York',
    state: 'NY',
    country: 'USA',
    price: 60000,
    description: 'Corporate week in New York with networking and Broadway shows.',
image: 'https://img.freepik.com/free-photo/statue-liberty-liberty-island-new-york_268835-780.jpg?semt=ais_hybrid&w=740&q=80'  },
  {
    id: 9,
    title: 'Paris Executive Retreat',
    city: 'Paris',
    country: 'France',
    price: 55000,
    description: 'Executive retreat in Paris with luxury stay and city tours.',
image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyWZ4-tloAycQuX_C72GgOOgEMVUzybB89ig&s'  },
  {
    id: 10,
    title: 'Sydney Team Building',
    city: 'Sydney',
    state: 'NSW',
    country: 'Australia',
    price: 48000,
    description: 'Team building activities and beach fun in Sydney.',
image: 'https://www.shutterstock.com/image-photo/sydney-new-south-wales-australia-600nw-2493933949.jpg'  },
  {
    id: 11,
    title: 'Tokyo Innovation Tour',
    city: 'Tokyo',
    country: 'Japan',
    price: 52000,
    description: 'Innovation tour in Tokyo with tech company visits.',
image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTySoxJzCg_OzclyRgcnj7lfRakB6M3EFqwgOZ4UrWw8zvSqnUZdyvHgAgWIEf9s1WXZmw&usqp=CAU'  },
  {
    id: 12,
    title: 'Cape Town Corporate Adventure',
    city: 'Cape Town',
    country: 'South Africa',
    price: 47000,
    description: 'Corporate adventure in Cape Town with safaris and team activities.',
image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1gPDXktHc396Atr2qUm5LdwCv0BXhUTuVuA&s'  },
  {
    id: 13,
    title: 'Toronto Business Retreat',
    city: 'Toronto',
    state: 'Ontario',
    country: 'Canada',
    price: 49000,
    description: 'Business retreat in Toronto with city tours and workshops.',
image: 'https://imgcld.yatra.com/ytimages/image/upload/v1473843341/Toronto_Overview.jpg'  },
  {
    id: 14,
    title: 'Bangkok Corporate Escape',
    city: 'Bangkok',
    country: 'Thailand',
    price: 42000,
    description: 'Corporate escape in Bangkok with cultural experiences.',
image: 'https://pattayacitytourcoltd.com/uploads/SightSeenImage/bangkok-city-tour-5314.jpg'  },
  {
    id: 15,
    title: 'Berlin Business Experience',
    city: 'Berlin',
    country: 'Germany',
    price: 51000,
    description: 'Business experience in Berlin with company visits and sightseeing.',
image: 'https://mediaim.expedia.com/localexpert/4834627/5dd9a3e8-b3c7-4d05-a8a9-dca5132f1d73.jpg?impolicy=resizecrop&rw=1005&rh=565'  },
  {
    id: 16,
    title: 'Dubai Expo Corporate Tour',
    city: 'Dubai',
    country: 'UAE',
    price: 43000,
    description: 'Corporate tour during Dubai Expo with exclusive access.',
image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/3b/e8/e3/dubai-burj-elarab-tour.jpg?w=1200&h=-1&s=1'  },
  {
    id: 17,
    title: 'San Francisco Tech Retreat',
    city: 'San Francisco',
    state: 'CA',
    country: 'USA',
    price: 57000,
    description: 'Tech retreat in San Francisco with Silicon Valley visits.',
image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp_AWiTBDg7Gb6iGWkiWtACEIp4wdanKlJOA&s'  },
  {
    id: 18,
    title: 'Zurich Corporate Summit',
    city: 'Zurich',
    country: 'Switzerland',
    price: 53000,
    description: 'Corporate summit in Zurich with luxury stay.',
image: 'https://img.traveltriangle.com/apac/attachments/pictures/888641/original/zurich_night.jpg'  },
  {
    id: 19,
    title: 'Rome Executive Tour',
    city: 'Rome',
    country: 'Italy',
    price: 56000,
    description: 'Executive tour in Rome with cultural experiences.',
image: 'https://media.istockphoto.com/id/1335772719/photo/3d-render-od-working-office-room.jpg?s=612x612&w=0&k=20&c=97jTDcmomkZrtS6l__jDBwfdQk0l6q5RRljKedW3ws0='  },
  {
    id: 20,
    title: 'Hong Kong Business Adventure',
    city: 'Hong Kong',
    country: 'China',
    price: 54000,
    description: 'Business adventure in Hong Kong with city tours and networking.',
image: 'https://ik.imgkit.net/3vlqs5axxjf/external/http://images.ntmllc.com/v4/destination/Hong-Kong/Hong-Kong-city/112086_SCN_HongKong_iStock466733790_Z8C705.jpg?tr=w-1200%2Cfo-auto'  }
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
  const navigate = useNavigate();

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
      <div className="flex flex-col md:flex-row gap-4 justify-center mt-8">
        <button onClick={() => navigate('/mystery-tours')} className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg shadow-lg transition-all duration-300">Go to Mystery Tours</button>
        <button onClick={() => navigate('/experiential-tours')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-lg transition-all duration-300">Go to Experiential Tours</button>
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
