import React from 'react';
import toast from 'react-hot-toast';




const handleStarted = () =>{
    toast.success('Thanks for Get Started')
}
const Hero = () => {
    return (
    <>
        <div>
            <div className="container mx-auto mt-20 flex flex-col lg:flex-row-reverse items-center justify-center gap-6 p-6 bg-cyan-100 shadow-lg">
                {/* Image Section */}
                <div className="flex-1 w-full">
                    <img
                    src="https://specials-images.forbesimg.com/imageserve/6233b1621631d49614c02f75//960x0.jpg?fit=scale"
                    className="w-full h-auto rounded-lg shadow-2xl object-cover"
                    alt="Box Office"
                    />
                </div>

                {/* Text Section */}
                <div className="flex-1 w-full flex flex-col items-center justify-center text-center space-y-4">
                    <h1 className="text-5xl font-bold text-primary">Short and Clean!</h1>
                    {/* <p className="text-base text-gray-600 max-w-md">
                        Learn the skills of tomorrow — today! From coding to creativity, our trending online courses help you stay ahead 
                        in a fast-changing world. Interactive lessons, real projects, and 24/7 access.
                    </p> */}

                    <p className="text-lg md:text-xl opacity-90 leading-relaxed">
                    Explore engaging lessons and improve your skills with our top online courses. 
                    Learn anywhere, anytime, and achieve your goals with expert guidance.
                    </p>
                    <button onClick={handleStarted} className="btn btn-primary">Get Started</button>
                </div>
            </div>
        </div>
    </>
    );

};

export default Hero;