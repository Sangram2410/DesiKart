import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp, FaFacebookF, FaInstagram, FaTwitter, FaPinterest } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const [isMoreInfoVisible, setIsMoreInfoVisible] = useState(false);
  const navigate = useNavigate();

  const toggleMoreInfo = () => {
    setIsMoreInfoVisible(!isMoreInfoVisible);
  };

  const socialLinks = [
    { platform: 'Facebook', url: 'https://www.facebook.com/AJIOlife', icon: <FaFacebookF /> },
    { platform: 'Instagram', url: 'https://www.instagram.com/AJIOlife/', icon: <FaInstagram /> },
    { platform: 'Twitter', url: 'https://twitter.com/AJIOlife', icon: <FaTwitter /> },
    { platform: 'Pinterest', url: 'https://pinterest.com/AJIOlife', icon: <FaPinterest /> },
  ];

  return (
    <footer className="bg-[#1c2a35] text-white py-10 px-5 md:px-20">
      {/* More about AJIO Section */}
      <div
        className="flex items-center justify-between cursor-pointer hover:text-gray-300 transition-all duration-300"
        onClick={toggleMoreInfo}
      >
        <h3 className="font-bold text-lg">More about shopping from AJIO</h3>
        {isMoreInfoVisible ? <FaChevronUp /> : <FaChevronDown />}
      </div>

      {/* Collapsible Paragraph */}
      {isMoreInfoVisible && (
        <p className="text-gray-400 mt-4 transition-all duration-300">
          AJIO offers a unique shopping experience with a curated selection of styles across categories for men, women, kids, and home. Enjoy exclusive promotions, easy returns, and a variety of payment options, making online shopping easier and more enjoyable.
        </p>
      )}

      {/* Footer Sections */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-10">
        {/* AJIO Column */}
        <div>
          <h3
            className="font-bold text-lg mb-3 cursor-pointer hover:text-gray-300 transition-all duration-300"
            onClick={() => navigate('/about')}
          >
            AJIO
          </h3>
          <ul className="space-y-2">
            {['Who We Are', 'Join Our Team', 'Terms & Conditions', 'We Respect Your Privacy', 'Fees & Payments', 'Returns & Refunds Policy', 'Promotions Terms & Conditions'].map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-gray-300 transition-all duration-300"
                onClick={() => navigate('/about')}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Help Column */}
        <div>
          <h3
            className="font-bold text-lg mb-3 cursor-pointer hover:text-gray-300 transition-all duration-300"
            onClick={() => navigate('/contact')}
          >
            Help
          </h3>
          <ul className="space-y-2">
            {['Track Your Order', 'Frequently Asked Questions', 'Returns', 'Cancellations', 'Payments', 'Customer Care', 'How Do I Redeem My Coupon'].map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-gray-300 transition-all duration-300"
                onClick={() => navigate('/contact')}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Shop by Column */}
        <div>
          <h3
            className="font-bold text-lg mb-3 cursor-pointer hover:text-gray-300 transition-all duration-300"
            onClick={() => navigate('/product')}
          >
            Shop by
          </h3>
          <ul className="space-y-2">
            {['Women', 'Kids', 'Indie', 'Stores', 'New Arrivals', 'Brand Directory', 'Home', 'Collections', 'Men'].map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-gray-300 transition-all duration-300"
                onClick={() => navigate('/product')}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Follow Us Column */}
        <div>
          <h3 className="font-bold text-lg mb-3">Follow us</h3>
          <ul className="space-y-2">
            {socialLinks.map(({ platform, url, icon }) => (
              <li key={platform} className="flex items-center space-x-2">
                {icon}
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline hover:text-gray-300 transition-all duration-300"
                >
                  {platform}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-500 my-8"></div>

      {/* Payment Methods & Secure Systems */}
      <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 space-y-4 md:space-y-0">
        {/* Payment Methods */}
        <div className="space-y-2 md:space-y-0 md:space-x-4">
          <h3 className="font-bold text-lg">Payment methods</h3>
          {['/path/to/net-banking.png', '/path/to/visa.png', '/path/to/mastercard.png', '/path/to/cash-on-delivery.png', '/path/to/jio-money.png'].map((src, idx) => (
            <img key={idx} src={src} alt="Payment Method" className="inline-block w-10 h-10 md:w-12 md:h-12" />
          ))}
        </div>

        {/* Secure Systems */}
        <div className="space-y-2 md:space-y-0 md:space-x-4">
          <h3 className="font-bold text-lg">Secure systems</h3>
          {['/path/to/ssl.png', '/path/to/256-bit-encryption.png'].map((src, idx) => (
            <img key={idx} src={src} alt="Secure System" className="inline-block w-10 h-10 md:w-12 md:h-12" />
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
