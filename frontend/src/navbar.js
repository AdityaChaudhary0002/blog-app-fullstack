// src/navbar.js
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white shadow p-4 flex items-center justify-between">
      <Link to="/" className="text-2xl font-bold text-indigo-400 flex items-center gap-2">
        <img src="/logo.svg" alt="logo" className="h-6" />
        MyBlog
      </Link>
      <div className="space-x-4">
        <Link
          to="/"
          className="hover:text-indigo-300 transition-colors duration-200"
        >
          Blogs
        </Link>
        <Link
          to="/create"
          className="hover:text-indigo-300 transition-colors duration-200"
        >
          Create
        </Link>
        <Link
          to="/login"
          className="hover:text-indigo-300 transition-colors duration-200"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="hover:text-indigo-300 transition-colors duration-200"
        >
          Signup
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
