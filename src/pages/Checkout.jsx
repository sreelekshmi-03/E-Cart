import React from "react";
import { Link } from "react-router-dom";

export default function Checkout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="bg-white rounded-xl shadow-md p-10 max-w-md text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">✅ Order Confirmed</h2>
        <p className="text-gray-600 mb-6">
          Thank you for shopping with <span className="font-semibold text-blue-700">E-Cart</span>! Your items will be shipped soon.
        </p>
        <Link
          to="/shop"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
