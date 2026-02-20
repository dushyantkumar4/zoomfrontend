import React from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div
      className={`w-full h-screen bg-[url("/zoombg.png")] bg-cover bg-center bg-no-repeat pt-30`}
    >
      {/* main content  */}
      <div className="flex justify-between items-center w-full">
        {/* left section */}
        <div className="flex flex-col items-start gap-5 w-1/2 pl-20">
          <h1 className="text-white font-semibold text-4xl">
            <span className="text-[#FF9839]">Connect</span> with your <br />{" "}
            Loved once
          </h1>
          <p className="text-gray-300 text-lg">Cover a distance by Decent Meet Call</p>
          <div role="button" className="cursor-pointer bg-[#D97500] rounded px-3 py-2 font-semibold text-xl">
            <Link to={"/auth"} className="text-white">Get Started</Link>
          </div>
          
        </div>
        {/* right section  */}
        <div className="w-1/2 h-auto flex justify-center items-center">
          <img src="/mobile.png" className="" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Landing;
