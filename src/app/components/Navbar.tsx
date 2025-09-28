import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-gray-800 shadow-md">
      <div className="px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center group">
          <svg
            className="h-6 w-6 text-indigo-400 mr-2 group-hover:text-indigo-300 transition"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>

          <span className="text-white text-xl font-semibold tracking-tight hover:text-gray-100 transition">
            Home
          </span>
        </Link>
        <Link href="/create" className="flex items-center group">
          <div className="flex items-center space-x-4">
            <span className="rounded-md border border-teal-400 px-3 py-1 text-sm font-medium text-teal-400 transition duration-150 ease-in-out hover:border-teal-200 hover:text-teal-200">
              + Create New Blog
            </span>
          </div>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
