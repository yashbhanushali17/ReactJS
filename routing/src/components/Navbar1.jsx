import React from "react";
import { Link } from "react-router-dom";

const Navbar1 = () => {
  return (
    <div className="flex items-center justify-between px-5 py-3 bg-blue-400">
      <h2 className="text-lg font-bold">Cohort</h2>
      <div className="flex gap-8">
        <Link  className="text-lg font-bold" to='/'>Home</Link>
        <Link  className="text-lg font-bold" to='/about'>About</Link>
        <Link  className="text-lg font-bold" to='/product'>Product</Link>
        <Link  className="text-lg font-bold" to='/courses'>Courses</Link>
        <Link  className="text-lg font-bold" to='/contact'>Contact</Link>
      </div>
    </div>
  );
};

export default Navbar1;
