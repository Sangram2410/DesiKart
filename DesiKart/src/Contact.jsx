import React from "react";
import { FaQuestionCircle, FaShippingFast, FaExchangeAlt, FaCreditCard, FaPhoneAlt, FaTags, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const Help = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-6 py-12">
            <h1 className="text-4xl font-bold text-orange-500 mb-8">Help Center</h1>
            <p className="text-lg text-gray-700 mb-8">Need assistance? We're here to help you with your shopping experience!</p>

            {/* Track Your Order Section */}
            <section className="w-full max-w-3xl bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold text-orange-600 mb-4">Track Your Order</h2>
                <p className="text-lg text-gray-700 mb-4">
                    To track your order, simply log in to your account and visit the "My Orders" section. 
                    You will find the tracking number and current status of your shipment there.
                </p>
                <div className="flex items-center space-x-4">
                    <FaShippingFast className="text-2xl text-gray-600" />
                    <p className="text-lg text-gray-700">Track your shipment for real-time updates on its delivery status.</p>
                </div>
            </section>

            {/* Frequently Asked Questions Section */}
            <section className="w-full max-w-3xl bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold text-orange-600 mb-4">Frequently Asked Questions</h2>
                <p className="text-lg text-gray-700 mb-4">
                    Visit our FAQ section for answers to common questions regarding products, orders, payments, and more. 
                    You can find quick solutions to many issues.
                </p>
                <div className="flex items-center space-x-4">
                    <FaQuestionCircle className="text-2xl text-gray-600" />
                    <p className="text-lg text-gray-700">Our FAQs cover a wide range of topics to assist you promptly.</p>
                </div>
            </section>

            {/* Returns Section */}
            <section className="w-full max-w-3xl bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold text-orange-600 mb-4">Returns</h2>
                <p className="text-lg text-gray-700 mb-4">
                    If you're not completely satisfied with your purchase, you can return it within 30 days. 
                    Ensure that the product is in its original condition. For more details, refer to our Returns Policy.
                </p>
                <div className="flex items-center space-x-4">
                    <FaExchangeAlt className="text-2xl text-gray-600" />
                    <p className="text-lg text-gray-700">Return your products easily through our simple return process.</p>
                </div>
            </section>

            {/* Cancellations Section */}
            <section className="w-full max-w-3xl bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold text-orange-600 mb-4">Cancellations</h2>
                <p className="text-lg text-gray-700 mb-4">
                    Orders can be canceled within 24 hours of purchase. After this period, cancellations are no longer possible, 
                    but you can return items within the return window.
                </p>
                <div className="flex items-center space-x-4">
                    <FaShippingFast className="text-2xl text-gray-600" />
                    <p className="text-lg text-gray-700">Cancel your order promptly if it's within the cancellation window.</p>
                </div>
            </section>

            {/* Payments Section */}
            <section className="w-full max-w-3xl bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold text-orange-600 mb-4">Payments</h2>
                <p className="text-lg text-gray-700 mb-4">
                    We accept multiple payment methods, including credit/debit cards, PayPal, and other secure payment gateways. 
                    All transactions are processed securely to ensure your peace of mind.
                </p>
                <div className="flex items-center space-x-4">
                    <FaCreditCard className="text-2xl text-gray-600" />
                    <p className="text-lg text-gray-700">Choose from various secure payment options to complete your purchase.</p>
                </div>
            </section>

            {/* Customer Care Section */}
            <section className="w-full max-w-3xl bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold text-orange-600 mb-4">Customer Care</h2>
                <p className="text-lg text-gray-700 mb-4">
                    Our customer support team is available 24/7 to assist you with any inquiries. Whether you need help with 
                    an order or have any concerns, we're here to help.
                </p>
                <div className="flex items-center space-x-4">
                    <FaPhoneAlt className="text-2xl text-gray-600" />
                    <p className="text-lg text-gray-700">Reach out to us anytime for personalized assistance.</p>
                </div>
            </section>

            {/* How Do I Redeem My Coupon Section */}
            <section className="w-full max-w-3xl bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold text-orange-600 mb-4">How Do I Redeem My Coupon?</h2>
                <p className="text-lg text-gray-700 mb-4">
                    To redeem your coupon, simply enter the code at checkout. Make sure the coupon is valid and within its expiration 
                    period. You will see the discount applied before completing your payment.
                </p>
                <div className="flex items-center space-x-4">
                    <FaTags className="text-2xl text-gray-600" />
                    <p className="text-lg text-gray-700">Use your coupon code during checkout to avail discounts.</p>
                </div>
            </section>

            {/* Contact Info Section */}
            <section className="w-full max-w-3xl bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold text-orange-600 mb-4">Contact Information</h2>
                <p className="text-lg text-gray-700 mb-4">
                    We would love to hear from you! Feel free to reach out to us via the following methods:
                </p>

                {/* Email */}
                <div className="flex items-center space-x-4 mb-4">
                    <FaEnvelope className="text-2xl text-gray-600" />
                    <a href="mailto:arkaprabha030303@gmail.com" className="text-lg text-blue-600 hover:underline hover:text-blue-800 transition duration-300">
                        arkaprabha030303@gmail.com
                    </a>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center space-x-4 mb-4">
                    <FaLinkedin className="text-2xl text-gray-600" />
                    <a href="https://www.linkedin.com/in/arkaprabha-chakraborty-0b2929302/" target="_blank" rel="noopener noreferrer" className="text-lg text-blue-600 hover:underline hover:text-blue-800 transition duration-300">
                        LinkedIn Profile
                    </a>
                </div>

                {/* GitHub */}
                <div className="flex items-center space-x-4">
                    <FaGithub className="text-2xl text-gray-600" />
                    <a href="https://github.com/Arkaprabha03" target="_blank" rel="noopener noreferrer" className="text-lg text-blue-600 hover:underline hover:text-blue-800 transition duration-300">
                        GitHub Profile
                    </a>
                </div>
            </section>
        </div>
    );
};

export default Help;
