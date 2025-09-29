import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const AdminDashboard = () => {
  const [users, setUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredUsers, setFilteredUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  // Load all registered users
  useEffect(() => {
    console.log('AdminDashboard: Loading users from localStorage...')
    
    const loadUsers = () => {
      try {
        const usersData = JSON.parse(localStorage.getItem('users')) || []
        console.log('AdminDashboard: Found users:', usersData)
        setUsers(usersData)
        setFilteredUsers(usersData)
        setIsLoading(false)
      } catch (error) {
        console.error('Error loading users:', error)
        setUsers([])
        setFilteredUsers([])
        setIsLoading(false)
      }
    }

    loadUsers()
    
    // Refresh every 2 seconds to catch new registrations
    const interval = setInterval(loadUsers, 2000)
    
    return () => clearInterval(interval)
  }, [])

  // Filter users based on search
  useEffect(() => {
    const filtered = users.filter(user =>
      user.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredUsers(filtered)
  }, [searchTerm, users])

  const deleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const updatedUsers = users.filter(user => user.id !== userId)
      setUsers(updatedUsers)
      localStorage.setItem('users', JSON.stringify(updatedUsers))
      alert('User deleted successfully!')
    }
  }

  const clearAllUsers = () => {
    if (window.confirm('Are you sure you want to delete ALL users? This action cannot be undone.')) {
      setUsers([])
      setFilteredUsers([])
      localStorage.setItem('users', JSON.stringify([]))
      alert('All users deleted successfully!')
    }
  }

  const exportUsers = () => {
    if (users.length === 0) {
      alert('No users to export!')
      return
    }

    const csvContent = "data:text/csv;charset=utf-8," +
      "ID,Full Name,Email,Registration Date\n" +
      users.map(user => 
        `"${user.id}","${user.fullName}","${user.email}","${new Date(user.createdAt).toLocaleDateString()}"`
      ).join("\n")
    
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", "registered_users.csv")
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const addSampleUsers = () => {
    const sampleUsers = [
      {
        id: '1',
        fullName: 'Netstella Infotech',
        email: 'abcd@gmail.com',
        password: '123456',
        createdAt: new Date().toISOString()
      },
      {
        id: '2', 
        fullName: 'Google',
        email: 'google@gmail.com',
        password: '123456',
        createdAt: new Date(Date.now() - 86400000).toISOString() // Yesterday
      }
    ]

    const existingUsers = JSON.parse(localStorage.getItem('users')) || []
    const updatedUsers = [...existingUsers, ...sampleUsers]
    
    setUsers(updatedUsers)
    localStorage.setItem('users', JSON.stringify(updatedUsers))
    alert('Sample users added!')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-purple-300">Loading users...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-teal-400 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-purple-700">Registered Users Dashboard</h1>
              <p className="text-purple-600 mt-2">Manage and view all registered users</p>
            </div>
            <Link
              to="/"
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-teal-900 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                <span className="text-2xl text-white">👥</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-purple-300">Total Users</p>
                <p className="text-2xl font-bold text-white">{users.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-teal-900 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg">
                <span className="text-2xl text-white">📅</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-purple-300">Today</p>
                <p className="text-2xl font-bold text-white">
                  {users.filter(user => 
                    new Date(user.createdAt).toDateString() === new Date().toDateString()
                  ).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-teal-900 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
                <span className="text-2xl text-white">🕐</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-purple-300">This Week</p>
                <p className="text-2xl font-bold text-white">
                  {users.filter(user => {
                    const weekAgo = new Date()
                    weekAgo.setDate(weekAgo.getDate() - 7)
                    return new Date(user.createdAt) > weekAgo
                  }).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-teal-900 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-red-500 to-yellow-500 rounded-lg">
                <span className="text-2xl text-white">📊</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-purple-300">Active</p>
                <p className="text-2xl font-bold text-white">{users.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="bg-cyan-800 rounded-lg shadow mb-6 p-4">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-purple-500 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-zinc-300 text-white placeholder-purple-400"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={addSampleUsers}
                className="bg-gradient-to-r from-purple-700 to-blue-700 text-white px-4 py-2 rounded-lg hover:from-purple-800 hover:to-zinc-800 transition-colors"
              >
                Add Sample Users
              </button>
              <button
                onClick={exportUsers}
                className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-green-700 transition-colors"
                disabled={users.length === 0}
              >
                Export CSV
              </button>
              <button
                onClick={clearAllUsers}
                className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:from-pink-700 hover:to-red-700 transition-colors"
                disabled={users.length === 0}
              >
                Clear All
              </button>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-zinc-600 rounded-lg shadow overflow-hidden">
          {filteredUsers.length === 0 ? (
            <div className="text-center py-12">
              <span className="text-6xl text-purple-500">📭</span>
              <h3 className="text-xl font-semibold text-white mt-4">
                {users.length === 0 ? 'No users registered yet' : 'No users found'}
              </h3>
              <p className="text-purple-300 mt-2">
                {searchTerm ? 'Try changing your search terms' : 'Register some users to see them here'}
              </p>
              {users.length === 0 && (
                <button
                  onClick={addSampleUsers}
                  className="mt-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors"
                >
                  Add Sample Users for Testing
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-purple-700">
                <thead className="bg-zinc-900">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-400 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-400 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-400 uppercase tracking-wider">
                      Registration Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-400 uppercase tracking-wider">
                      User ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-zinc-700 divide-y divide-purple-800">
                  {filteredUsers.map((user, index) => (
                    <tr key={user.id} className={index % 2 === 0 ? 'bg-zinc-900' : 'bg-zinc-800'}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                            {user.fullName?.charAt(0)?.toUpperCase() || 'U'}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-white">{user.fullName}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-purple-200">{user.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-purple-200">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </div>
                        <div className="text-sm text-purple-400">
                          {new Date(user.createdAt).toLocaleTimeString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-purple-400 font-mono">{user.id?.slice(-8)}...</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => deleteUser(user.id)}
                          className="text-pink-400 hover:text-red-500 transition-colors"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard