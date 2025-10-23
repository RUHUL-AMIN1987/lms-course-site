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
                    <h1 className="text-5xl font-bold text-primary">Box Office News!</h1>
                    <p className="text-base text-gray-600 max-w-md">
                    Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem quasi.
                    In deleniti eaque aut repudiandae et a id nisi.
                    </p>
                    <button onClick={handleStarted} className="btn btn-primary">Get Started</button>
                </div>
            </div>
        </div>
    </>
    );

};

export default Hero;