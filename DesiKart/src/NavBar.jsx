import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BsPersonFill, BsCartPlusFill } from "react-icons/bs";

const NavBar = () => {
  const navigate = useNavigate();

  const handleLoginSignup = () => {
    // Navigate to login/signup page
    navigate("/login");
  };

  const handleCartClick = () => {
    // Navigate to cart page
    navigate("/cart");
  };

  const [dropdown, setDropdown] = useState(false);

  const handleMouseHover = () => {
    setDropdown(true);
  };

  const handleMouseLeave = () => {
    setDropdown(false);
  };

  return (
    <div className="bg-gray-100">
      <nav className="bg-white shadow-md fixed w-full top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-blue-600 flex items-center">
            <div className="w-20">
              <img src="/public/logo/logo.png" alt="logo" className="h-12 w-auto" />
            </div>
          </Link>

          <ul className="flex space-x-6 items-center">
            <li className="hover:text-blue-600 transition duration-300 ease-in-out">
              <Link to="/" className="text-gray-700 font-semibold">
                Home
              </Link>
            </li>
            <li className="hover:text-blue-600 transition duration-300 ease-in-out">
              <Link to="/about" className="text-gray-700 font-semibold">
                About
              </Link>
            </li>
            <li
              onMouseEnter={handleMouseHover}
              onMouseLeave={handleMouseLeave}
              className="relative hover:text-blue-600 transition duration-300 ease-in-out"
            >
              <Link to="/product" className="text-gray-700 font-semibold">
                Product
              </Link>
              {dropdown && (
                <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md">
                  <ul className="text-gray-700">
                    <li className="hover:bg-blue-100 px-4 py-2">
                      <Link to="/product/women">Women</Link>
                    </li>
                    <li className="hover:bg-blue-100 px-4 py-2">
                      <Link to="/product/kids">Kids</Link>
                    </li>
                    <li className="hover:bg-blue-100 px-4 py-2">
                      <Link to="/product/indie">Indie</Link>
                    </li>
                    <li className="hover:bg-blue-100 px-4 py-2">
                      <Link to="/product/stores">Stores</Link>
                    </li>
                    <li className="hover:bg-blue-100 px-4 py-2">
                      <Link to="/product/new-arrivals">New Arrivals</Link>
                    </li>
                    <li className="hover:bg-blue-100 px-4 py-2">
                      <Link to="/product/brand-directory">Brand Directory</Link>
                    </li>
                    <li className="hover:bg-blue-100 px-4 py-2">
                      <Link to="/product/home">Home</Link>
                    </li>
                    <li className="hover:bg-blue-100 px-4 py-2">
                      <Link to="/product/collections">Collections</Link>
                    </li>
                    <li className="hover:bg-blue-100 px-4 py-2">
                      <Link to="/product/men">Men</Link>
                    </li>
                  </ul>
                </div>
              )}
            </li>
            <li className="hover:text-blue-600 transition duration-300 ease-in-out">
              <Link to="/contact" className="text-gray-700 font-semibold">
                Contact
              </Link>
            </li>
            <li>
              <div className="border-2 border-gray-300 rounded-full flex items-center px-2 py-1">
                <input
                  type="text"
                  placeholder="Search"
                  className="rounded-full px-2 py-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300 ease-in-out"
                />
              </div>
            </li>
            <li className="hover:text-blue-600 transition duration-300 ease-in-out cursor-pointer">
              {/* Login/Signup Icon */}
              <BsPersonFill size="24px" className="text-gray-700" onClick={handleLoginSignup} />
            </li>
            <li className="hover:text-blue-600 transition duration-300 ease-in-out cursor-pointer">
              {/* Cart Icon */}
              <BsCartPlusFill size="24px" className="text-gray-700" onClick={handleCartClick} />
            </li>
          </ul>
        </div>
      </nav>
      {/* Padding to ensure content doesn't overlap with fixed nav */}
    </div>
  );
};

export default NavBar;
