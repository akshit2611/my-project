import { useState, useEffect, useRef } from 'react'

const Home = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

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
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      delay: 0
    },
    {
      id: 2,
      title: 'Corporate Tour',
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      delay: 200
    },
    {
      id: 3,
      title: 'Mystery Tour',
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      delay: 400
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-purple-900 text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{
            backgroundImage: 'url("https://plus.unsplash.com/premium_photo-1663956111757-534bcb550932?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")'
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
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
      <section id="about" className="py-16 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-blue-500 mb-8">About Us</h2>
          <p className="text-lg text-cyan-200 text-center max-w-3xl mx-auto">
            We create meaningful travel experiences that connect people with cultures, 
            communities, and themselves. Our adventures are designed to inspire, educate, 
            and create lasting memories.
          </p>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section ref={sectionRef} className="py-20 bg-zinc-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Featured Tours
            </h2>
            <p className="text-xl text-cyan-300 max-w-3xl mx-auto">
              Discover our carefully curated travel experiences that will transform your perspective
            </p>
          </div>

          {/* Tours Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {tours.map((tour, index) => (
              <div
                key={tour.id}
                className={`group relative bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-1000 transform hover:scale-105 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
                style={{
                  transitionDelay: `${tour.delay}ms`,
                }}
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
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
                  <button className="inline-flex items-center text-blue-600 font-semibold group-hover:text-purple-600 transition-all duration-300 transform group-hover:translate-x-2">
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

                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-blue-500/10 rounded-full group-hover:bg-blue-500/20 transition-all duration-500" />
                <div className="absolute bottom-4 left-4 w-6 h-6 bg-purple-500/10 rounded-full group-hover:bg-purple-500/20 transition-all duration-500 delay-100" />
              </div>
            ))}
          </div>

          {/* Animated Background Elements */}
          <div className="absolute left-0 top-1/4 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-slow" />
          <div className="absolute right-0 top-1/2 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-slow delay-1000" />
        </div>
      </section>
    </div>
  )
}

export default Home