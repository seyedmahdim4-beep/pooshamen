
import React from 'react'

function Trust() {
    return (
        <div className='container flex flex-col items-center justify-center gap-y-12 my-14 py-6 md:py-10 md:px-23 font-primary text-purple-title bg-neutral20 rounded-3xl shadow-[0px_0px_10px_0px_#00000014]'>

            {/* title */}
            <div className='flex flex-col justify-center items-center gap-y-4 mx-6.75'>
                <h4 className='text-xl md:text-[28px] leading-7.5 md:leading-7'>
                    پوشامن، همراه شما در انتخابی بهتر
                </h4>

                <h5 className='text-base md:text-lg leading-7 md:leading-8 font-semibold'>
                    از انتخاب محصول تا تحویل سفارش، برای یک خرید ساده و مطمئن کنار شما هستیم
                </h5>
            </div>

            {/* svgs */}
            <div className="grid grid-cols-2 sm:flex items-center justify-between gap-y-8 gap-x-8 sm:gap-x-10 md:gap-x-13 lg:gap-x-22">

                <div className="flex flex-col items-center justify-center gap-y-6">
                    <img src="/icons/medal-star.svg" alt="" />
                    <h5 className="font-semibold lg:font-bold text-base lg:text-2xl leading-7 lg:leading-9">
                        کیفیت انتخاب شده
                    </h5>
                </div>

                <div className="flex flex-col items-center justify-center gap-y-6">
                    <img src="/icons/clipboard-tick.svg" alt="" />
                    <h5 className="font-semibold lg:font-bold text-base lg:text-2xl leading-7 lg:leading-9">
                        انتخاب مطمئن
                    </h5>
                </div>

                <div className="flex flex-col items-center justify-center gap-y-6">
                    <img src="/icons/headphone.svg" alt="" />
                    <h5 className="font-semibold lg:font-bold text-base lg:text-2xl leading-7 lg:leading-9">
                        پشتیبانی همراه شما
                    </h5>
                </div>

                <div className="flex flex-col items-center justify-center gap-y-6">
                    <img src="/icons/shield-tick.svg" alt="" />
                    <h5 className="font-semibold lg:font-bold text-base lg:text-2xl leading-7 lg:leading-9">
                        خرید آسان و مطمئن
                    </h5>
                </div>

            </div>
        </div>
    )
}

export default Trust
