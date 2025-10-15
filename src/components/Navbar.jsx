import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const cart = useSelector(state => state.cart.items);

  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">🛒 E-Cart</h1>
      <div className="space-x-6">
        <Link className="hover:text-yellow-400" to="/">Home</Link>
        <Link className="hover:text-yellow-400" to="/shop">Shop</Link>
        <Link className="hover:text-yellow-400" to="/cart">
          Cart <span className="bg-yellow-400 text-gray-900 px-2 py-0.5 rounded ml-1">{cart.reduce((total, item) => total + item.quantity, 0)}</span>
        </Link>
      </div>
    </nav>
  );
}
