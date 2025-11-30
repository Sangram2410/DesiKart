import React from 'react'

const Service
 = () => {
  return (
             <div className="mt-4 px-4 text-center">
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
                </div>
    </div>
  )
}

export default Service;
