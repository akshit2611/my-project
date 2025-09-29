import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom';

const Home = () => {
  // 20 popular Indian cities with details and images
  const exploreCities = [
    {
      id: 1,
      name: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      description: 'The city of dreams, famous for Bollywood, Gateway of India, and vibrant nightlife.',
      image: 'https://www.holidaymonk.com/wp-content/uploads/2022/04/Gateway-Of-India-MUMBAI.jpg',
      price: 3500
    },
    {
      id: 2,
      name: 'Delhi',
      state: 'Delhi',
      country: 'India',
      description: 'Capital city, home to Red Fort, Qutub Minar, and rich history.',
      image: 'https://s7ap1.scene7.com/is/image/incredibleindia/red-fort-delhi1-attr-hero?qlt=82&ts=1742170492880',
      price: 3200
    },
    {
      id: 3,
      name: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      description: 'IT hub, lush gardens, and pleasant climate.',
      image: 'https://plus.unsplash.com/premium_photo-1697729606469-027395aadb6f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmFuZ2Fsb3JlJTIwaW5kaWF8ZW58MHx8MHx8fDA%3D',
      price: 3400
    },
    {
      id: 4,
      name: 'Chennai',
      state: 'Tamil Nadu',
      country: 'India',
      description: 'Cultural capital, Marina Beach, and ancient temples.',
      image: 'https://cdn.britannica.com/13/100813-050-708D93FE/Kapaleeswarar-temple-Hindu-Mylapore-Chennai-India-Tamil.jpg',
      price: 3100
    },
    {
      id: 5,
      name: 'Kolkata',
      state: 'West Bengal',
      country: 'India',
      description: 'City of Joy, Howrah Bridge, and colonial architecture.',
      image: 'https://www.oyorooms.com/travel-guide/travel-guide/wp-content/uploads/sites/7/2021/03/Visit-in-Kolkata-1.jpg',
      price: 3000
    },
    {
      id: 6,
      name: 'Hyderabad',
      state: 'Telangana',
      country: 'India',
      description: 'Charminar, biryani, and tech parks.',
      image: 'https://images.pexels.com/photos/720726/pexels-photo-720726.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
      price: 3300
    },
    {
      id: 7,
      name: 'Pune',
      state: 'Maharashtra',
      country: 'India',
      description: 'Education hub, forts, and pleasant weather.',
      image: 'https://static.toiimg.com/photo/msid-58475845,width-96,height-65.cms',
      price: 3200
    },
    {
      id: 8,
      name: 'Jaipur',
      state: 'Rajasthan',
      country: 'India',
      description: 'Pink City, palaces, and vibrant culture.',
      image: 'https://media.istockphoto.com/id/1398087835/photo/pink-palace-hawa-mahal-jaipur-india-beautiful-sunset-view.jpg?s=612x612&w=0&k=20&c=S8X6bk4Mdp0xu624dFZCHfobotdwdIp7K1FEQJV6hkI=',
      price: 3100
    },
    {
      id: 9,
      name: 'Ahmedabad',
      state: 'Gujarat',
      country: 'India',
      description: 'Sabarmati Ashram, textile industry, and heritage sites.',
      image: 'https://jollymiles.com/wp-content/uploads/2020/11/dc37b-img_4367.jpg',
      price: 3000
    },
    {
      id: 10,
      name: 'Goa',
      state: 'Goa',
      country: 'India',
      description: 'Beaches, nightlife, and Portuguese heritage.',
      image: 'https://s7ap1.scene7.com/is/image/incredibleindia/1-palolem-beach-goa-goa-city-hero?qlt=82&ts=1742182084999',
      price: 4000
    },
    {
      id: 11,
      name: 'Lucknow',
      state: 'Uttar Pradesh',
      country: 'India',
      description: 'City of Nawabs, kebabs, and historical monuments.',
      image: 'https://images.pexels.com/photos/18357603/pexels-photo-18357603.jpeg?cs=srgb&dl=pexels-aawara-musafir-505457275-18357603.jpg&fm=jpg',
      price: 2900
    },
    {
      id: 12,
      name: 'Bhopal',
      state: 'Madhya Pradesh',
      country: 'India',
      description: 'Lakes, heritage, and green spaces.',
      image: 'https://www.holidify.com/images/cmsuploads/compressed/15923026218_19c1354563_b_20170406211233.jpg',
      price: 2800
    },
    {
      id: 13,
      name: 'Chandigarh',
      state: 'Punjab/Haryana',
      country: 'India',
      description: 'Planned city, gardens, and architecture.',
      image: 'https://i.pinimg.com/originals/13/c6/af/13c6af77b212b3773e6c5c1e0a82b3c7.jpg',
      price: 3000
    },
    {
      id: 14,
      name: 'Indore',
      state: 'Madhya Pradesh',
      country: 'India',
      description: 'Cleanest city, food, and temples.',
      image: 'https://media.istockphoto.com/id/539001564/photo/rajwada-palace-indore.jpg?s=612x612&w=0&k=20&c=ihbWY77GKzZXNmYfvz3dUDpZissBxxcrfSDSMSqa548=',
      price: 2900
    },
    {
      id: 15,
      name: 'Varanasi',
      state: 'Uttar Pradesh',
      country: 'India',
      description: 'Spiritual capital, ghats, and temples.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6vyvY-C0p313B3LyFwKh86IyjKapzBewEjQ&s',
      price: 3100
    },
    {
      id: 16,
      name: 'Surat',
      state: 'Gujarat',
      country: 'India',
      description: 'Diamond city, textile hub, and beaches.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs0qC3PwMymaQlniA7src_YfO-2BbioGvzRNL6gsHd3ARZvu0Z7W2rYyBS7J-iLJpy6AA&usqp=CAU',
      price: 3000
    },
    {
      id: 17,
      name: 'Nagpur',
      state: 'Maharashtra',
      country: 'India',
      description: 'Orange city, zero mile, and tiger reserves.',
      image: 'https://www.luxurytrailsofindia.com/wp-content/uploads/2016/12/nagpurmaharashtraindia.jpg',
      price: 2800
    },
    {
      id: 18,
      name: 'Kedarnath',
      state: 'Himachal Pradesh',
      country: 'India',
      description: 'Temples, Devotion and pleasant climate.',
      image: 'https://www.chardham-pilgrimage-tour.com/assets/images/shri-kedarnath-temple_02.webp',
      price: 2900
    },
    {
      id: 19,
      name: 'Mysore',
      state: 'Karnataka',
      country: 'India',
      description: 'Palaces, gardens, and Dasara festival.',
      image: 'https://images.unsplash.com/photo-1600112356915-089abb8fc71a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bXlzb3JlJTIwcGFsYWNlfGVufDB8fDB8fHww',
      price: 3000
    },
    {
      id: 20,
      name: 'Amritsar',
      state: 'Punjab',
      country: 'India',
      description: 'Golden Temple, history, and food.',
      image: 'https://whyweseek.com/wp-content/uploads/2018/03/Golden-Temple-at-Night-Amritsar.jpg',
      price: 3200
    }
  ];

  // Modal state for city tours
  const [showCityModal, setShowCityModal] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);
  const [cityPersons, setCityPersons] = useState(1);
  const [cityRooms, setCityRooms] = useState(1);
  const [cityDays, setCityDays] = useState(1);
  const cityTotalPrice = selectedCity ? selectedCity.price * cityPersons * cityRooms * cityDays : 0;

  const openCityModal = (city) => {
    setSelectedCity(city);
    setShowCityModal(true);
    setCityPersons(1);
    setCityRooms(1);
    setCityDays(1);
  };

  const closeCityModal = () => {
    setShowCityModal(false);
    setSelectedCity(null);
  };
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const tours = [
    {
      id: 1,
      title: 'Experiential Tours',
      description: 'Immersive cultural, culinary, and nature experiences in India and abroad.',
      image: 'https://blog.guestrevu.com/hubfs/blog-files/trend-digest-solo-travellers-GuestRevu.jpg',
      delay: 0,
      link: '/experiential-tours'
    },
    {
      id: 2,
      title: 'Corporate Tour',
      description: 'Luxury retreats, team-building, and business tours in top cities worldwide.',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      delay: 200,
      link: '/corporate-tours'
    },
    {
      id: 3,
      title: 'Mystery Tour',
      description: 'Exciting tours with surprise destinations and activities in India and abroad.',
      image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      delay: 400,
      link: '/mystery-tours'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-200">
      {/* Hero Section */}
      <section className="relative text-white min-h-[600px] md:min-h-[800px] flex items-center pb-0 mb-0">
        <div className="absolute inset-0 bg-cover bg-center opacity-80"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518391846015-55a9cc003b25?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG5ldyUyMHlvcmt8ZW58MHx8MHx8fDA%3D")',
            minHeight: '80px',
            height: '80%',
            width: '100%'
          }}>
            
          </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-48" style={{zIndex:2}}>
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight animate-fade-in-up">
              Where Travel Meets Experience
            </h1>
            <p className="text-xl lg:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animate-delay-200">
              Meaningful adventures and cultural experiences for travellers, teams, and communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animate-delay-400">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Explore Tours
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-gray-900 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
                Customise A Private Tour
              </button>
            </div>
          </div>
        </div>
    </section>
    {/* About Section */}
  <section id="about" className="pt-0 bg-slate-200 mb-10 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sm:text-5xl sm:font-bold sm:text-center sm:text-teal-700 sm:mb-8 text-3xl font-bold text-center text-teal-700 mb-8">About Us</h2>
          <p className="sm:text-lg sm:text-purple-700 sm:font-bold sm:text-center sm:max-w-3xl sm:mx-auto \\ text-base text-purple-700 font-bold text-center max-w-3xl mx-auto">
            We create meaningful travel experiences that connect people with cultures, 
            communities, and themselves. Our adventures are designed to inspire, educate, 
            and create lasting memories.
          </p>
        </div>
      </section>

      {/* Featured Tours Section */}
  <section  ref={sectionRef} className="py-20 bg-slate-300 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h2 id="#tours" className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Featured Tours
            </h2>
            <p className="text-xl text-red-500 max-w-4xl mx-auto font-bold">
              Discover our carefully curated travel experiences that will transform your perspective
            </p>
          </div>

          {/* Tours Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {tours.map((tour, index) => (
              <div key={tour.id}
                className={`group relative bg-teal-500 rounded-2xl shadow-xl overflow-hidden transition-all duration-1000 transform hover:scale-105 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
                style={{
                  transitionDelay: `${tour.delay}ms`,
                  cursor: 'pointer'
                }}
                onClick={() => navigate(tour.link)}>

                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img src={tour.image} alt={tour.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  {/* Animated Border */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/50 rounded-2xl transition-all duration-500" />
                </div>
                {/* Content */}
                <div className="p-6 relative z-10">
                  {/* Animated Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {tour.title}
                    </span>
                  </h3>
                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {tour.description}
                  </p>
                  {/* Animated Button */}
                  <button className="inline-flex items-center text-blue-600 font-semibold group-hover:text-purple-600 transition-all duration-300 transform group-hover:translate-x-2" onClick={e => {e.stopPropagation();navigate(tour.link);}}>
                    Explore More
                    <svg 
                      className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore India Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-200 to-pink-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-orange-600 mb-4 animate-fade-in">
              Explore India
            </h2>
            <p className="text-xl text-purple-800 max-w-2xl mx-auto animate-fade-in">
              Discover cities and states across India, with unique experiences and details.
            </p>
          </div>
          {/* Cities grid will be added next */}
          {/* Cities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {exploreCities.map((city, idx) => (
              <div key={city.id} className="bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-700 hover:scale-105 flex flex-col min-h-[370px] border border-gray-200">
                <div className="relative h-48 overflow-hidden">
                  <img src={city.image} alt={city.name} className="w-full h-full object-cover" style={{minHeight:'180px'}} />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg md:text-2xl font-bold text-orange-500 mb-2 break-words">{city.name}</h3>
                  <p className="text-red-500 mb-1 text-sm md:text-base">{city.state}, {city.country}</p>
                  <p className="text-purple-800 mb-2 flex-1 text-xs md:text-base">{city.description}</p>
                  <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg w-full mt-2 text-sm md:text-base" onClick={() => openCityModal(city)}>
                    Confirm Booking
                  </button>
                </div>
              </div>
            ))}
          </div>
          {/* City Modal */}
          {showCityModal && selectedCity && (
            <div className="fixed inset-0 bg-zinc-600 bg-opacity-80 flex items-center justify-center z-50" style={{overflowY: 'auto'}} onClick={closeCityModal}>
              <div className="bg-zinc-800 p-0 rounded-2xl shadow-2xl w-full max-w-lg md:max-w-xl relative mx-2 my-4 md:mx-4 md:my-8 border border-gray-200" style={{maxHeight: '95vh', overflowY: 'auto'}} onClick={e => e.stopPropagation()}>
                <button className="absolute top-2 right-2 md:top-4 md:right-4 text-gray-700 text-xl md:text-2xl bg-red-500 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-gray-300 z-10" onClick={closeCityModal}>×</button>
                <img src={selectedCity.image} alt={selectedCity.name} className="rounded-t-2xl w-full h-48 md:h-64 object-cover shadow-lg" />
                <div className="p-4 md:p-8">
                  <h2 className="text-lg md:text-2xl font-bold text-orange-400 mb-2 leading-tight break-words">{selectedCity.name}</h2>
                  <p className="text-red-500 mb-2 text-sm md:text-lg">{selectedCity.state}, {selectedCity.country}</p>
                  <p className="text-purple-600 mb-4 break-words text-xs md:text-base">{selectedCity.description}</p>
                  <form className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="mb-2">
                      <label className="block text-orange-400 mb-1">Number of Persons</label>
                      <input type="number" min={1} value={cityPersons} onChange={e => setCityPersons(Number(e.target.value))} className="w-full p-2 rounded bg-gray-100 text-gray-700 text-sm md:text-base border border-gray-300" />
                    </div>
                    <div className="mb-2">
                      <label className="block text-orange-400 mb-1">Number of Rooms</label>
                      <input type="number" min={1} value={cityRooms} onChange={e => setCityRooms(Number(e.target.value))} className="w-full p-2 rounded bg-gray-100 text-gray-700 text-sm md:text-base border border-gray-300" />
                    </div>
                    <div className="mb-2">
                      <label className="block text-orange-400 mb-1">Number of Days</label>
                      <input type="number" min={1} value={cityDays} onChange={e => setCityDays(Number(e.target.value))} className="w-full p-2 rounded bg-gray-100 text-gray-700 text-sm md:text-base border border-gray-300" />
                    </div>
                  </form>
                  <p className="text-green-400 font-bold mb-4 text-base md:text-lg">Total Price: ₹{cityTotalPrice}</p>
                  <div className="flex gap-2 md:gap-4">
                    <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 md:py-3 w-full rounded-lg text-sm md:text-lg shadow-lg" style={{flex:1}}>Confirm Booking</button>
                    <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 md:py-3 w-full rounded-lg text-sm md:text-lg shadow-lg" style={{flex:1}} onClick={closeCityModal}>Cancel</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Home