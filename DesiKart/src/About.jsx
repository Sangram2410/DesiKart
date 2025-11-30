import React from "react";
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt } from 'react-icons/fa';

const About = () => {
    return (
        <div className="min-h-screen bg-gray-100 text-gray-900 py-16 px-6">
            <div className="max-w-6xl mx-auto text-center">
                {/* About Me Section */}
                <h1 className="text-4xl font-semibold text-orange-600 mb-8">About Us</h1>
                <p className="text-lg text-gray-700 mb-8">
                    Welcome to our eCommerce platform! We are a dedicated team working to bring you the best online shopping experience. 
                    Our goal is to offer a wide variety of products, top-notch customer service, and a seamless shopping journey.
                </p>

                {/* Who We Are Section */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold text-orange-600 mb-4">Who We Are</h2>
                    <p className="text-lg text-gray-700">
                        We are a passionate team of eCommerce professionals, designers, and developers committed to providing a user-friendly 
                        platform where you can shop for quality products at competitive prices. With years of experience in the industry, 
                        we ensure that every product is handpicked to meet your needs.
                    </p>
                </section>

                {/* Join Our Team Section */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold text-orange-600 mb-4">Join Our Team</h2>
                    <p className="text-lg text-gray-700">
                        We're always looking for talented individuals to join our team. If you're passionate about eCommerce, technology, 
                        and customer satisfaction, we would love to hear from you! Join us and help shape the future of online shopping.
                    </p>
                </section>

                {/* Terms & Conditions Section */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold text-orange-600 mb-4">Terms & Conditions</h2>
                    <p className="text-lg text-gray-700">
                        By using our platform, you agree to our terms and conditions. These terms outline the rules and guidelines for 
                        using our website, making purchases, and interacting with our services. Please review them carefully before proceeding.
                    </p>
                </section>

                {/* We Respect Your Privacy Section */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold text-orange-600 mb-4">We Respect Your Privacy</h2>
                    <p className="text-lg text-gray-700">
                        Your privacy is important to us. We take all necessary measures to ensure that your personal and payment information 
                        is kept secure and confidential. For more details, refer to our privacy policy to learn how we handle your data.
                    </p>
                </section>

                {/* Fees & Payments Section */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold text-orange-600 mb-4">Fees & Payments</h2>
                    <p className="text-lg text-gray-700">
                        We offer a transparent pricing structure. Payments are securely processed through our trusted partners, and we accept 
                        multiple payment methods to make your shopping experience as convenient as possible. For any payment-related queries, 
                        feel free to contact our support team.
                    </p>
                </section>

                {/* Returns & Refunds Policy Section */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold text-orange-600 mb-4">Returns & Refunds Policy</h2>
                    <p className="text-lg text-gray-700">
                        We understand that sometimes products may not meet your expectations. If you're not satisfied with your purchase, 
                        we offer an easy return and refund process. Please review our return policy for more details on how to initiate returns.
                    </p>
                </section>

                {/* Promotions Terms & Conditions Section */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold text-orange-600 mb-4">Promotions Terms & Conditions</h2>
                    <p className="text-lg text-gray-700">
                        From time to time, we offer special promotions, discounts, and deals. Please review the terms and conditions for each 
                        promotion to ensure eligibility and understand the guidelines for redeeming discounts.
                    </p>
                </section>

                {/* Contact Information */}
                <div className="mt-12 max-w-md mx-auto text-center space-y-6">
                    <div className="flex items-center justify-center space-x-4">
                        <FaEnvelope className="text-2xl text-gray-600" />
                        <a href="mailto:arkaprabha030303@gmail.com" className="text-lg text-blue-600 hover:underline transition duration-300">
                            arkaprabha030303@gmail.com
                        </a>
                    </div>
                    <div className="flex items-center justify-center space-x-4">
                        <FaLinkedin className="text-2xl text-gray-600" />
                        <a href="https://www.linkedin.com/in/arkaprabha-chakraborty-0b2929302/" target="_blank" rel="noopener noreferrer" className="text-lg text-blue-600 hover:underline transition duration-300">
                            LinkedIn Profile
                        </a>
                    </div>
                    <div className="flex items-center justify-center space-x-4">
                        <FaGithub className="text-2xl text-gray-600" />
                        <a href="https://github.com/Arkaprabha03" target="_blank" rel="noopener noreferrer" className="text-lg text-blue-600 hover:underline transition duration-300">
                            GitHub Profile
                        </a>
                    </div>
                    <div className="flex items-center justify-center space-x-4">
                        <FaMapMarkerAlt className="text-2xl text-gray-600" />
                        <p className="text-lg text-gray-700">Hooghly, WestBengal, India</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
