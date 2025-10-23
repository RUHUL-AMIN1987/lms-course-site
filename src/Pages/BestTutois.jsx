import React from 'react';
import img1 from '../assets/img-13.jpg'; // Replace with actual image paths
import img2 from '../assets/img-14-1.jpg';
import img3 from '../assets/img-4.jpg';
import toast from 'react-hot-toast';


const handleTutors = () =>{
  toast.success('Thanks For Our Site Visit');
};
const Tutors = () => {

  return (
    <div className="mt-20 bg-amber-50 py-10">
      <p className="text-center text-[#33d2c8] text-lg md:text-xl">Our Difference</p>
      <h1 className="text-3xl md:text-5xl font-bold text-primary text-center pb-5">
        The Best Tutors in Town
      </h1>
      <div
        onClick={handleTutors}
        className="flex flex-col md:flex-row gap-6 px-5 md:px-10 pb-10 justify-center cursor-pointer"
      >
        <div className="border-2 rounded-2xl border-[#33d2c8] bg-white shadow-md w-full md:w-1/3">
          <img
            className="p-3 rounded-2xl w-full h-72 object-cover"
            src={img1}
            alt="Liam Nguyen"
          />
          <h2 className="text-xl md:text-2xl font-bold text-primary text-center">
            Liam Nguyen
          </h2>
          <p className="text-lg md:text-xl text-center pb-3">
            Email: <span className="text-base md:text-[20px]">liam@skillswap.com</span>
          </p>
        </div>
        <div className="border-2 rounded-2xl border-[#33d2c8] bg-white shadow-md w-full md:w-1/3">
          <img
            className="p-3 rounded-2xl w-full h-72 object-cover"
            src={img2}
            alt="Beginner Photography"
          />
          <h2 className="text-xl md:text-2xl font-bold text-primary text-center">
            Beginner Photography
          </h2>
          <p className="text-lg md:text-xl text-center pb-3">
            Email: <span className="text-base md:text-[20px]">rajiv@skillswap.com</span>
          </p>
        </div>
        <div className="border-2 rounded-2xl border-[#33d2c8] bg-white shadow-md w-full md:w-1/3">
          <img
            className="p-3 rounded-2xl w-full h-72 object-cover"
            src={img3}
            alt="Yoga for Mind and Body"
          />
          <h2 className="text-xl md:text-2xl font-bold text-primary text-center">
            Yoga for Mind and Body
          </h2>
          <p className="text-lg md:text-xl text-center pb-3">
            Email: <span className="text-base md:text-[20px]">anita@skillswap.com</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Tutors;