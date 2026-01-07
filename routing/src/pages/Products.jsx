import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Products = () => {
  return (
    <div>
      <div className='flex gap-10 px-10 py-6 justify-center'>
        <Link className='text-xl font-bold' to='men'>Men</Link>
        <Link className='text-xl font-bold' to='women'>Women</Link>
      </div>
      <Outlet />
    </div>
  )
}

export default Products
