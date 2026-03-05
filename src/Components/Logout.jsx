import React from 'react'

const Logout = () => {
  return (
    <div>

        <h1 className=' text-center text-3xl font-bold text-red-700 '>Logout</h1>
        <p className='text-center'>You have been successfully logged out.</p>
        <button className='block mx-auto mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300'>Logout</button>
    </div>
  )
}

export default Logout