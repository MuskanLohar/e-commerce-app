import React from 'react'

const Navbar = () => {
  return (
     <nav className='text-white shadow-xl bg-green-500 flex items-center justify-between p-2 px-8'>
           <a href="/"> <h1 className='text-lg font-bold'>My.store</h1></a>
            <ul className='flex space-x-4 md:space-x-10'>
              <li>
                <a href="/products">Products</a>
              </li>
              <li>
                <a href="/card">Card</a>
              </li>
              {/* <li>
                <a href="/Login">Login</a>
              </li>
              <li>
                <a href="/card">Register</a>
              </li> */}
            </ul>
          </nav>
  )
}

export default Navbar
