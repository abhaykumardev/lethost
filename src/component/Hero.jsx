import React from "react";
import { assets } from "../assets/assets";
const Hero = () => {
  return (
    <div className="py-32 relative">
      <div className="absolute inset-0 opacity-15">
        <img
          className="object-center object-cover h-screen w-full"
          src={assets.backgImg}
          alt=""
        />
      </div>
      <div className="container mx-auto px-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          {/* left side */}
          <div className="w-full md:w-1/2 mt-16">
            <div className="flex flex-col">
              <div className="px-4 py-2.5 w-[300px] bg-purple-900 text-white shadow rounded-full mb-6">
                <span>Let's-Charge your Website today
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl text-shadow-black font-bold mb-7">
                <span>Premium Web Hosting</span><br/>
                <span>Solution for your Business</span>
              </h1>
              <p className="text-xl text-shadow-black/80 mb-8">Lightning-fast Hosting with 99.9% uptime, top-notch security, and 24/7 expert support to keep your Website running</p>
              <div className="relative flex items-center gap-4">
                <button className="px-8 py-3 bg-violet-800 text-white font-semibold rounded cursor-pointer shadow-xl">Get Started</button>
                <button className="px-8 py-3 border-2 border-dark rounded cursor-pointer text-dark font-semibold shadow-xl">View Plan</button>
              </div>
            </div>
          </div>

          {/* right side */}
          <div className="w-full md:w-1/2">
            <img className="w-full h-full rounded object-cover object-center " src={assets.HeroImg} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
