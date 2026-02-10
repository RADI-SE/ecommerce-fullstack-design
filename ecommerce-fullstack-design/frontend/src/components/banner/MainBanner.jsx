import React from 'react'
import Banner from '../../assets/images/Banner-borad.png'
function MainBanner() {
    return (
        <div className="relative">
            <img
                src={Banner}
                alt="Banner"
                className="w-[800px] h-[360px] rounded-lg object-cover"
            />

            <div className="absolute inset-0 flex flex-col justify-center items-start p-10">
                <h5 className="text-[28px]">Latest trending</h5>
                <h1 className="text-[32px] font-bold">Electronic items</h1>
                <button className="mt-4 w-[119px] h-[40px] bg-white rounded-md hover:bg-blue-600 hover:text-white">
                    Learn more
                </button>
            </div>
        </div>

    )
}

export default MainBanner