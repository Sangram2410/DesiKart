import Slider from 'react-slick';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import im1 from '/public/banner/banner1.png';
import im2 from '/public/banner/banner2.png';
import im3 from '/public/banner/banner3.jpg';

import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

// Arrow components

function NextArrow(props) {
  const { onClick } = props;

  return (
    <div
      className="slick-arrow slick-next"
      style={{ ...arrowStyles, right: '20px' }}
      onClick={onClick}
    >
      <FaArrowRight />
    </div>
  );
}

function PrevArrow(props) {
  const { onClick } = props;

  return (
    <div
      className="slick-arrow slick-prev"
      style={{ ...arrowStyles, left: '20px' }}
      onClick={onClick}
    >
      <FaArrowLeft />
    </div>
  );
}

const arrowStyles = {
  display: 'block',
  color: 'black',
  borderRadius: '100%',
  padding: '10px',
  cursor: 'pointer',
  zIndex: 9999,
};

// Banner component

export default function Banner() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <Slider {...settings} className="h-[100vh]">
      {/* Slide 1 */}
      <div className="relative h-[100vh]">
        <img
          src={im1}
          alt="Random Technology"
          className="w-full h-full object-cover object-top"
        />
        <div className="text-white p-8 text-center justify-center items-center left-0 right-0 absolute top-64">
          <h1 className="text-3xl font-bold">Our Amazing Services</h1>
          <p className="mt-4">Bringing innovation to your door.</p>
        </div>
      </div>

      {/* Slide 2 */}
      <div className="relative h-[100vh]">
        <img
          src={im2}
          alt="Random Business"
          className="w-full h-full object-cover object-top"
        />
        <div className="text-white p-8 text-center justify-center items-center left-0 right-0 absolute top-64">
          <h1 className="text-3xl font-bold">Why Choose Us?</h1>
          <p className="mt-4">We guarantee the best results.</p>
        </div>
      </div>

      {/* Slide 3 */}
      <div className="relative h-[100vh]">
        <img
          src={im3}
          alt="Random Business"
          className="w-full h-full object-cover object-top"
        />
        <div className="text-white p-8 text-center justify-center items-center left-0 right-0 absolute top-64">
          <h1 className="text-3xl font-bold">Why Choose Us?</h1>
          <p className="mt-4">We guarantee the best results.</p>
        </div>
      </div>
    </Slider>
  );
}
