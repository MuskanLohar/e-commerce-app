import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='min-h-[90vh] p-8 w-full flex-col md:flex-row  flex items-center justify-center'>
    <div className='p-8 w-full md:w-1/2'>
      <h1 className='text-2xl font-bold '>shop products Anytime</h1>
      <p className='text-sm my-2 mb-6'>24/7 Online shopping</p>
      <Link to="/products" className='bg-green-500 p-2 text-sm text-white font-bold rounded-md hover:bg-gray-600 cursor-pointer '>Browse Products</Link>
    </div>
   <div className='w-50 flex items-center justify-center'>
     <img src="https://cdn0.iconfinder.com/data/icons/cyber-monday-109/512/E-commerce.png" alt="" />
   </div>
    </div>
    
  )
}

export default Home
