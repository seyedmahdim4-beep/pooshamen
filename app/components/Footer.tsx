import React from 'react'
import FooterColumns from './minor components/FooterColumns'

function Footer() {

    type FooterColumnType = {
        title: string;
        items: string[];
    };

    const footerColumns: FooterColumnType[] = [
        {
            title: 'دسترسی سریع',
            items: [
                'پیگیری سفارش',
                'سوالات متداول',
                'قوانین و مقررات',
                'شرایط بازگشت کالا',
            ],
        },
        {
            title: 'همراه با ما',
            items: [
                'درباره ما',
                'تماس با ما',
                'مجله پوشامن',
                'همکاری در فروش',
            ],
        },
        {
            title: 'اطلاعات تماس',
            items: [
                'شماره تماس:\n ۰۲۱ - ۱۲۳۴۵۶۷۸',
                'ایمیل: info@pooshman.com',
                'آدرس:',
                'تهران - پیروزی - برج آرامیس',
            ],
        },
    ];

    return (
        <footer className='container flex flex-col gap-y-8 sm:gap-y-12 items-center sm:items-stretch justify-center sm:justify-between px-4 xl:px-0'>

            {/* card */}
            <div className='relative flex items-center justify-center h-50 md:h-79.5 bg-primary80 rounded-2xl mt-21.5'>

                {/* content */}
                <div className=' text-center flex flex-col  items-center justify-center gap-y-6 px-4 md:px-0 ' >
                    <h2 className='font-bold text-base md:text-4xl leading-7 md:leading-13.5 text-[#ECFEFF] '>از جدیدترین تخفیف‌ها و کالکشن‌ها جا نمون!</h2>

                    <p className='font-medium text-sm md:text-2xl leading-6 md:leading-9 text-primary10 px-15'>با عضویت در خبرنامه پوشامن، ۱۰٪ تخفیف روی اولین خرید هدیه بگیر.</p>

                    <div className='h-10 md:h-15 min-w-50 max-w-180 flex  justify-between gap-x-6'>

                        <a className='flex items-center justify-center w-63 md:w-120 text-xs md:text-base leading-6 md:leading-7 font-bold text-neutral10 bg-black hover:bg-zinc-800 transition rounded-xl z-20' href="#">
                            عضویت و دریافت هدیه
                        </a>

                        <input className='block w-full border  border-neutral10 focus:outline-neutral10 text-left text-primary10 py-4.25 px-5 rounded-md' type="text" placeholder='Email address' />
                    </div>

                </div>

                {/* shapes */}
                <img className='absolute right-0 bottom-0' src="/icons/white-circle.svg" alt="" />
                <img className='absolute left-0 top-0' src="/icons/gray-circle.svg" alt="" />

            </div>

            <div className=' flex sm:hidden flex-col gap-y-6 w-62'>

                <div className='flex items-center gap-x-4'>
                    <img src="/icons/logo.svg" alt="" />
                    <h4 className='text-[28px] leading-7 text-purple-title'>پوشامن</h4>
                </div>

                <p className='text-sm leading-6 text-primary90 '>پوشامن؛ مرجع تخصصی پوشاک مردانه با تمرکز بر کیفیت، راحتی و استایل مینیمال. ما اینجا هستیم تا به شما کمک کنیم در هر موقعیتی، بهترینِ خودتان باشید</p>

                <div className='flex gap-x-3.5'>
                    <img src="/icons/facebook.svg" alt="" />
                    <img src="/icons/twiter.svg" alt="" />
                    <img src="/icons/instagram.svg" alt="" />
                    <img src="/icons/whats app.svg" alt="" />
                </div>

            </div>

            {/* main footer */}
            <div className='grid grid-cols-2 md:grid-cols-3 gap-y-12 sm:gap-10  xl:flex items-center justify-center md:justify-between lg:gap-x-17.5 my-12'>

                <div className=' hidden sm:flex flex-col gap-y-6 w-62'>

                    <div className='flex items-center gap-x-4'>
                        <img src="/icons/logo.svg" alt="" />
                        <h4 className='text-[28px] leading-7 text-purple-title'>پوشامن</h4>
                    </div>

                    <p className='text-sm leading-6 text-primary90 '>پوشامن؛ مرجع تخصصی پوشاک مردانه با تمرکز بر کیفیت، راحتی و استایل مینیمال. ما اینجا هستیم تا به شما کمک کنیم در هر موقعیتی، بهترینِ خودتان باشید</p>

                    <div className='flex gap-x-3.5'>
                        <img src="/icons/facebook.svg" alt="" />
                        <img src="/icons/twiter.svg" alt="" />
                        <img src="/icons/instagram.svg" alt="" />
                        <img src="/icons/whats app.svg" alt="" />
                    </div>

                </div>

                {/* footer columns */}
                {footerColumns.map((column) => (
                    <FooterColumns
                        key={column.title}
                        title={column.title}
                        items={column.items}
                    />
                ))}

                <div className='grid grid-cols-2'>
                    <img src="/images/footer/neshan.png" alt="" />
                    <img src="/images/footer/enamad.png" alt="" />
                    <img src="/images/footer/sep.png" alt="" />
                </div>



            </div>

            <div className='flex items-center justify-center border-t-2 border-primary70 py-6' >
                <p className='font-medium text-sm leading-6 text-center text-primary70'>تمامی حقوق مادی و معنوی این وب‌سایت متعلق به پوشامن است. 1405 ©</p>
            </div>

        </footer>
    )
}

export default Footer