
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";

const Navbar = () => {
  const { user, logoutUser } = useContext(StoreContext);

  return (
    <nav className="bg-white shadow-md px-8 py-4">
      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">
          MyBlog
        </h1>

        {/* Navigation Links */}
        <div className="flex gap-6">
          <Link to="/" className="text-gray-700 hover:text-blue-600 transition">
            Home
          </Link>

          <Link to="/about" className="text-gray-700 hover:text-blue-600 transition">
            About
          </Link>

          <Link to="/blogs" className="text-gray-700 hover:text-blue-600 transition">
            Blogs
          </Link>

          <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition">
            Contact
          </Link>
        </div>

        {/* Login / Dashboard */}
        {/* Login / Dashboard */}
{user ? (
  <div className="flex items-center gap-3">
    <Link
      to="/dashboard"
      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
    >
      Dashboard
    </Link>

    <button
      onClick={logoutUser}
      className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
    >
      Logout
    </button>
  </div>
) : (
  <div className="flex gap-3">
    <Link
      to="/login"
      className="border border-blue-600 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50"
    >
      Login
    </Link>

    <Link
      to="/register"
      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
    >
      Signup
    </Link>
  </div>
)}

      </div>
    </nav>
  );
};

export default Navbar;
