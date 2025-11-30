import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const HomePage = () => {
    const navigate = useNavigate();

    const handleOnClick = (path) => {
        navigate(path);
    };

    return (
        <div className="relative min-h-screen bg-gray-100">
            
            {/* Hero Section with banner image */}
            {/* <div className="relative">
                <img src="\public\banner\banner3.jpg" alt="banner" className="w-full h-[550px] " />
                <div className="absolute inset-0 flex items-center justify-start pl-20 bg-black bg-opacity-40">
                    <div className="text-white text-4xl font-bold">
                    <h1 className="mb-4 leading-tight" style={{fontFamily: "'Rowdies', sans-serif"}}>
                        Elevate your style. <br /> Unleash the trendsetter within <br /> with our bold new collection!
                    </h1>

                        <button
                            onClick={() => handleOnClick("/services")}
                            className="mt-4 py-3 px-6 bg-orange-500 text-white rounded-lg shadow-lg hover:bg-orange-600 hover:scale-105 transform transition duration-300 ease-in-out"
                        >
                            Shop Now
                        </button>
                    </div>
                </div>
            </div> */}

            {/* Navigation Buttons */}
            {/* <div className="flex justify-center space-x-10 mt-8">
                <button
                    onClick={() => handleOnClick("/about")}
                    className="py-3 px-6 bg-orange-400 text-white font-semibold rounded-lg shadow-md hover:bg-orange-500 hover:scale-105 transform transition duration-300 ease-in-out"
                >
                    About
                </button>
                <button
                    onClick={() => handleOnClick("/services")}
                    className="py-3 px-6 bg-orange-400 text-white font-semibold rounded-lg shadow-md hover:bg-orange-500 hover:scale-105 transform transition duration-300 ease-in-out"
                >
                    Services
                </button>
                <button
                    onClick={() => handleOnClick("/contact")}
                    className="py-3 px-6 bg-orange-400 text-white font-semibold rounded-lg shadow-md hover:bg-orange-500 hover:scale-105 transform transition duration-300 ease-in-out"
                >
                    Contact
                </button>
            </div> */}

            {/* Features Section */}
            {/* <div className="mt-4 px-4 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Why Choose Us?</h2>
                <div className="flex justify-around max-w-6xl mx-auto space-x-4">
                    <div className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out">
                        <h3 className="text-2xl font-semibold mb-4 text-orange-500">Latest Collection</h3>
                        <p className="text-gray-700">
                            Stay on trend with our latest styles and exclusive offers.
                        </p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out">
                        <h3 className="text-2xl font-semibold mb-4 text-orange-500">High-Quality Materials</h3>
                        <p className="text-gray-700">
                            We use only the best materials to ensure comfort and durability.
                        </p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out">
                        <h3 className="text-2xl font-semibold mb-4 text-orange-500">Affordable Prices</h3>
                        <p className="text-gray-700">
                            Get premium quality without breaking the bank.
                        </p>
                    </div>
                </div> */}
            {/* </div> */}
        </div>
    );
};

export default HomePage;
