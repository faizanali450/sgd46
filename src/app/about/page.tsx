"use client";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158"
          alt="About HP"
          width={800}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4 text-blue-600">About Us</h1>
        <p className="text-lg text-gray-700">
          We are redefining technology with innovative laptops and PCs designed for speed, power, and durability.
        </p>
      </div>
    </section>
  );
};

export default AboutPage;
