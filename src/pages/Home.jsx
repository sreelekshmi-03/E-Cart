import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-8 md:px-20 py-16 bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url('https://indian-retailer.s3.ap-south-1.amazonaws.com/s3fs-public/2022-02/parcel-paper-cartons-with-shopping-cart-logo-trolley-laptop-keyboard.jpg')`
      }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Hero Content */}
      <motion.div
        className="relative z-10 text-center md:text-left max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          Elevate Your Shopping <br />
          <span className="text-yellow-400">Experience</span> with E-Cart
        </h1>

        <p className="text-gray-200 text-lg md:text-xl mb-8 leading-relaxed">
          Discover curated collections, add products effortlessly, and enjoy a seamless online shopping experience  <span className="font-semibold text-yellow-400"></span>  <span className="font-semibold text-yellow-400"></span>.
        </p>

        <Link
          to="/shop"
          className="inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg text-lg font-semibold shadow-md transition-transform transform hover:scale-105"
        >
          Explore Collection
        </Link>
      </motion.div>
    </div>
  );
}
