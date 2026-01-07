import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="nav">
      <h3> FitWeb</h3>
      <div> 

     {/* using this a tag we get reloading of pages so for stop that we use link tag instead of a tag we have import Link tag first */}

        {/* <a href="/">Home</a>
        <a href="/Contact">Contact</a> 
        <a href="/About">About</a> */}

       <Link to='/'>Home</Link>
       <Link to='/About'>About</Link>
       <Link to='/Contact'>Contact</Link>  

      </div>
    </div>
  );
};

export default Navbar;
