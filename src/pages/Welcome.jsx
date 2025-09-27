import { Link } from 'react-router-dom'

const Welcome = ({ currentUser }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
              Welcome to TravelMeaning!
            </h1>
          </div>
          
          <div className="px-6 py-8">
            <div className="text-center mb-8">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4">
                {currentUser?.fullName?.charAt(0).toUpperCase() || 'U'}
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">
                Hello, {currentUser?.fullName}!
              </h2>
              <p className="text-gray-600 mt-2">
                We're excited to have you on board
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Your Profile</h3>
                <p className="text-sm text-gray-600">
                  <strong>Email:</strong> {currentUser?.email}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Member since:</strong> {new Date(currentUser?.createdAt).toLocaleDateString()}
                </p>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="font-semibold text-purple-900 mb-2">Ready to Explore?</h3>
                <p className="text-sm text-gray-600">
                  Discover meaningful adventures and create unforgettable memories with our curated experiences.
                </p>
              </div>
            </div>

            <div className="text-center space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Link
                to="/"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
              >
                Browse Tours
              </Link>
              <button className="inline-block border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors duration-200">
                Customize Experience
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Welcome