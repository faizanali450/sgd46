"use client";
import Image from "next/image";
import React from "react";

const ContactPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1580894732444-8ecded7900cd"
          alt="Contact HP"
          width={800}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4 text-blue-600">Contact Us</h1>
        <p className="text-lg text-gray-700 mb-4">
          Have questions? We’re here to help. Reach out for support or product inquiries.
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-full shadow hover:bg-blue-500 transition">
          Get in Touch
        </button>
      </div>
    </section>
  );
};

export default ContactPage;
