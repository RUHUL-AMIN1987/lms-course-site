import React from 'react';

const WhatWeDo = () => {
    return (
            <div className="flex flex-col items-center text-center py-10 px-4">
            {/* Title at top */}
                <h1 className="text-5xl font-bold text-primary mb-8">
                    Hello
                </h1>

                {/* 1, 2, 3 boxes/buttons */}
                <div className="flex gap-6">
                    <div className="bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-600 transition">
                        <button className="btn btn-wide">Wide</button>
                        <button className="btn btn-wide">Wide</button>
                        <button className="btn btn-wide">Wide</button>
                        <button className="btn btn-wide">Wide</button>
                        <button className="btn btn-wide">Wide</button>
                    </div>
                    <div className="bg-green-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-600 transition">
                        <p className='py-2'>Lorem ipsum dolor sit amet consectetur adipiscing</p>
                        <p className='py-2'>Lorem ipsum dolor sit amet consectetur adipiscing</p>
                        <p className='py-2'>Lorem ipsum dolor sit amet consectetur adipiscing</p>
                        <p className='py-2'>Lorem ipsum dolor sit amet consectetur adipiscing</p>
                        <p className='py-2'>Lorem ipsum dolor sit amet consectetur adipiscing</p>
                    </div>
                    <div className="bg-purple-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-purple-600 transition">
                    <img src="" alt="" />
                   </div>
                </div>
            </div>


    );
};

export default WhatWeDo;