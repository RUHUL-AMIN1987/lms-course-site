import React from 'react';
import bgImg from '../assets/backgoround-2.png';
import toast from 'react-hot-toast';





const handleSend = () =>{
    toast.success('Successful Send Message!');
};
const ContactUs = () => {
  return (
    <div
      className="bg-cover bg-center bg-cyan-100 flex  container mx-auto mt-20"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
        <div className="flex flex-col py-10 items-center justify-center md:flex-row w-full ">
            {/* Left Side: Title */}
            <div className="flex flex-col items-center justify-center md:items-start md:justify-start">
                <h1 className="text-5xl font-bold text-primary text-center md:text-left">
                    Contact Us
                </h1>
                <p className="text-center md:text-left mt-3 text-gray-600 max-w-xl">
                    Your feedback matters to us! Reach out 
                    for any questions, suggestions, or support — we’ll
                    make sure you get the best help possible.
                </p>
            </div>


            {/* Right Side: Form */}
            <div className=" flex justify-center md:justify-end mt-8 md:mt-0">
            <div className="card-body w-full max-w-md">
                <fieldset>
                {/* Name */}
                <label className="label">
                    <span className="label-text text-primary text-2xl font-semibold">Name</span>
                </label>
                <input
                    type="text"
                    className="input input-bordered w-full"
                    placeholder="Your Name"
                    aria-label="Name"
                />

                {/* Email */}
                <label className="label">
                    <span className="label-text text-primary text-2xl font-semibold">Email</span>
                </label>
                <input
                    type="email"
                    className="input input-bordered w-full"
                    placeholder="Email"
                    aria-label="Email"
                />

                {/* Message */}
                <label className="label">
                    <span className="label-text text-primary text-2xl font-semibold">Message</span>
                </label>
                <textarea
                    className="textarea textarea-bordered w-full"
                    placeholder="Message..."
                    aria-label="Message"
                ></textarea>

                {/* Button */}
                <button onClick={handleSend} className="btn btn-primary mt-4 w-full">Send</button>
                </fieldset>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;