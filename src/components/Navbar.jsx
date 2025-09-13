import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='w-full h-20 flex justify-between items-center bg-gray-300 text-black shadow-md p-4'>
        <div className='text-xl font-bold'>
            User Blogs
        </div>
        <div>
            <ul className='flex space-x-6'>
                <Link to= "/" className='hover:text-blue-400 transition duration-300'>Create User</Link>
                <Link to = "/alluser" className='hover:text-blue-400 transition duration-300'>All User</Link>
            </ul>
        </div>
    </nav>
  )
}

export default Navbar