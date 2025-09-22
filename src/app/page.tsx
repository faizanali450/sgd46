"use client";
import Image from "next/image";


const HomePage = () => {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      
      <img
        src="cheep.jpg"
        alt="Tech Home"
        
        className="object-cover w-Full"
      />
      <div className="absolute inset-0 bg-black/60 -z-10"></div>

      
      <h1 className="text-5xl font-extrabold text-white drop-shadow-lg mb-4">
        Welcome to Better HP 🔥
      </h1>
      <p className="text-lg text-gray-200 max-w-xl mb-6">
        Power, performance, and design — explore the future of computing.
      </p>
      <button className="px-6 py-3 bg-white text-black font-semibold rounded-full shadow hover:bg-gray-200 transition">
        Learn More
      </button>
    </main>
  );
};

export default HomePage;
