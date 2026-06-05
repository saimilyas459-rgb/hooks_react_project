import React from 'react'

function Card({username}) {
    console.log(username);
    
  return (
    
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-96 bg-white rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition duration-300">
        
        {/* Cover Image */}
        <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>

        {/* Profile Section */}
        <div className="flex flex-col items-center -mt-16 px-6 pb-6">
          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
          />

          <h2 className="mt-4 text-2xl font-bold text-gray-800">
            {username}
          </h2>

          <p className="text-gray-500">Senior Software Engineer</p>

          <p className="text-center text-gray-600 mt-3">
            Passionate React Developer with expertise in Tailwind CSS,
            Django, and modern web technologies.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Follow
            </button>

            <button className="px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
              Message
            </button>
          </div>

          {/* Stats */}
          <div className="flex justify-between w-full mt-8 text-center">
            <div>
              <h3 className="font-bold text-lg">1.2K</h3>
              <p className="text-gray-500 text-sm">Followers</p>
            </div>

            <div>
              <h3 className="font-bold text-lg">350</h3>
              <p className="text-gray-500 text-sm">Projects</p>
            </div>

            <div>
              <h3 className="font-bold text-lg">98%</h3>
              <p className="text-gray-500 text-sm">Rating</p>
            </div>
          </div>
        </div>

      </div>
    </div>
    
  )
}

export default Card