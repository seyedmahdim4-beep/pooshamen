
import React from 'react'
import SmallBtn from './btns/SmallBtn'

function HeroSection() {
    return (
        <div className='container lg:px-4 flex flex-col-reverse lg:flex-row items-center justify-center md:justify-between gap-y-6 mt-6'>
            {/* hero title */}
            <div className='font-primary pr-6 md:pr-0'>
                <h4 className='text-xl leading-7.5 xl:text-[28px] text-primary70 xl:leading-7 mb-8'>کالکشن جدید 2027</h4>

                <h2 className='text-xl xl:text-4xl leading-7.5 xl:leading-13.5 text-purple-title'>استایلی که کیفیت و راحتی را معنا می‌کند</h2>

                <div className='font-semibold text-lg leading-8 text-[#4B5563] mt-6'>طراحی‌شده برای مردانی که در انتخاب لباس به جزئیات و دوخت اهمیت می‌دهند.</div>

                {/* buttons */}
                <div className='flex flex-col xl:flex-row md:gap-x-2 xl:gap-x-6 gap-y-6 my-16'>
                    <div className='w-76.25 h-14.5'>
                        <SmallBtn className='bg-primary80 hover:bg-primary10 hover:border hover:border-primary80 px-4 py-7 rounded-lg group transition-colors duration-300 ease-in-out'>
                            <div className='flex items-center gap-x-2'>
                                <svg className='w-8 h-8 text-primary10 group-hover:text-primary80 transition-colors duration-300 ease-in-out' viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M4.01343 14.96V20.9467C4.01343 26.9334 6.41343 29.3334 12.4001 29.3334H19.5868C25.5734 29.3334 27.9734 26.9334 27.9734 20.9467V14.96" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                                    <path d="M16 16C18.44 16 20.24 14.0134 20 11.5734L19.12 2.66669H12.8933L12 11.5734C11.76 14.0134 13.56 16 16 16Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                                    <path d="M24.4133 16C27.1066 16 29.08 13.8134 28.8133 11.1334L28.44 7.46669C27.96 4.00002 26.6267 2.66669 23.1333 2.66669H19.0667L20 12.0134C20.2267 14.2133 22.2133 16 24.4133 16Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                                    <path d="M7.52009 16C9.72009 16 11.7068 14.2133 11.9201 12.0134L12.2134 9.06669L12.8534 2.66669H8.78675C5.29342 2.66669 3.96009 4.00002 3.48009 7.46669L3.12009 11.1334C2.85342 13.8134 4.82675 16 7.52009 16Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                                    <path d="M16.0001 22.6667C13.7734 22.6667 12.6667 23.7734 12.6667 26V29.3334H19.3334V26C19.3334 23.7734 18.2267 22.6667 16.0001 22.6667Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                                </svg>
                                <span className='text-2xl font-bold text-primary10 group-hover:text-primary80 leading-7 transition-colors duration-300 ease-in-out'>مشاهده و خرید کالکشن</span>
                            </div>
                        </SmallBtn>
                    </div>

                    <div className='w-60.5 h-14.5'>
                        <SmallBtn className='bg-primary10 hover:bg-primary80 border-[1px] border-primary80 px-4 py-7 rounded-lg group transition-colors duration-300 ease-in-out'>
                            <div className='flex items-center gap-x-2'>
                                <svg className='text-primary80 group-hover:text-primary10 transition-colors duration-300 ease-in-out' width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12.2134 14.4933C12.08 14.48 11.92 14.48 11.7734 14.4933C8.60002 14.3867 6.08002 11.7867 6.08002 8.58666C6.08002 5.31999 8.72002 2.66666 12 2.66666C15.2667 2.66666 17.92 5.31999 17.92 8.58666C17.9067 11.7867 15.3867 14.3867 12.2134 14.4933Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                                    <path d="M21.88 5.33334C24.4667 5.33334 26.5467 7.42668 26.5467 10C26.5467 12.52 24.5467 14.5733 22.0533 14.6667C21.9467 14.6533 21.8267 14.6533 21.7067 14.6667" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                                    <path d="M5.54665 19.4133C2.31998 21.5733 2.31998 25.0933 5.54665 27.24C9.21331 29.6933 15.2266 29.6933 18.8933 27.24C22.12 25.08 22.12 21.56 18.8933 19.4133C15.24 16.9733 9.22665 16.9733 5.54665 19.4133Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                                    <path d="M24.4533 26.6667C25.4133 26.4667 26.32 26.08 27.0666 25.5067C29.1466 23.9467 29.1466 21.3734 27.0666 19.8134C26.3333 19.2534 25.44 18.88 24.4933 18.6667" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                                </svg>
                                <span className='text-2xl text-primary80 group-hover:text-primary10 leading-7 transition-colors duration-300 ease-in-out'>درباره پوشامن</span>
                            </div>
                        </SmallBtn>
                    </div>
                </div>

                <div className='flex flex-wrap items-center -mr-4 justify-center md:justify-between gap-x-2 md:gap-x-3 lg:gap-x-5.75 gap-y-6'>
                    <div className='flex items-center gap-x-1 md:gap-x-4'>
                        <img src="./icons/box.svg" alt="" />
                        <h6 className='text-xl leading-7.5 text-purple-title'>ارسال سریع</h6>
                    </div>

                    <div className='flex items-center gap-x-1 md:gap-x-4 sm:px-5.75 sm:border-x border-x-purple-title'>
                        <img src="./icons/discount-shape.svg" alt="" />
                        <h6 className='text-xl leading-7.5 text-purple-title'>مناسب‌ترین قیمت</h6>
                    </div>

                    <div className='flex items-center gap-x-1 md:gap-x-4'>
                        <img src="./icons/security-card.svg" alt="" />
                        <h6 className='text-xl leading-7.5 text-purple-title'>پرداخت امن</h6>
                    </div>
                </div>
            </div>

            {/* hero banner */}
            <div>
                <img className='w-95 h-103 md:w-157 md:h-145 xl:h-170' src="/images/banner/banner.png" alt="" />
            </div>
        </div>
    )
}

export default HeroSection
