import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className=" z-500 bg-[url('/zoombg.png')] bg-cover bg-no-repeat fixed w-full">
      <nav className="flex justify-between items-center px-[1.2rem] py-5" >
        <Link to={"/landing"} className="text-white text-[1.8rem] font-medium">Decent Meet</Link>
        <div className="flex gap-5 justify-around items-center">
          <button className="text-white cursor-pointer text-xl font-medium">Join as Guest</button>
          <button className="text-white cursor-pointer text-xl font-medium">Register</button>
          <button className="text-white cursor-pointer text-xl font-medium">Login</button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
