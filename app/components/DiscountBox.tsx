import React from 'react'
import SmallBtn from './btns/SmallBtn'
import DiscountCard from './minor components/DiscountCard';
import Timer from './minor components/Timer';

type Product = {
    id: number;
    title: string;
    category: string;
    price: number;
    oldPrice: number;
    discount: string;
    image: string;
    colors: {
        name: string;
        hex: string;
    }[];
    extraColors: number;
}

const products: Product[] = [

    {
        id: 1,
        title: "تیشرت مراکشی کبریتی پنبه لاکرا",
        category: "تیشرت",
        price: 1399000,
        oldPrice: 1550000,
        discount: "10%",
        image: "/images/products/sabz.png",
        colors: [
            { name: "نسکافه‌ای", hex: "#A58B7C" },
            { name: "سفید", hex: "#FFFFFF" },
            { name: "سبز", hex: "#00B52B" },
        ],
        extraColors: 3,
    },
    {
        id: 2,
        title: "دورس سه نخ ساده بیسیک",
        category: "دورس",
        price: 799000,
        oldPrice: 860000,
        discount: "7%",
        image: "/images/products/abi.png",
        colors: [
            { name: "سبزآبی", hex: "#07877E" },
            { name: "سبز فسفری", hex: "#83D83D" },
            { name: "آبی", hex: "#2998E8" },
        ],
        extraColors: 3,
    },
    {
        id: 3,
        title: "هودی سه نخ بیسیک",
        category: "هودی",
        price: 1499000,
        oldPrice: 1599000,
        discount: "7%",
        image: "/images/products/3nakh.png",
        colors: [
            { name: "نسکافه‌ای", hex: "#A58B7C" },
            { name: "سفید", hex: "#FFFFFF" },
            { name: "سبز فسفری", hex: "#83D83D" },
        ],
        extraColors: 2,
    },
];


function DiscountBox() {
    return (
        <div className='container flex flex-wrap items-center justify-center gap-y-4 gap-x-31 px-1 py-7 md:px-14 bg-primary80 rounded-3xl  '>
            {/* banner */}
            <div className='flex flex-col justify-center items-center gap-y-6 py-9.25'>
                <img src="/icons/percent.svg" alt="" />
                <img src="/icons/shegeft.svg" alt="" />
                <Timer/>
                <div>
                    <SmallBtn className='flex bg-neutral10 text-primary80 rounded-lg  '>
                        <div>مشاهده همه</div>
                        <svg className='w-4 h-10 stroke-primary90 rotate-90'
                            viewBox="0 0 18 9"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M16.59 0.75L10.07 7.27C9.3 8.04 8.04 8.04 7.27 7.27L0.75 0.75"
                                strokeWidth="1.5"
                                strokeMiterlimit="10"
                                strokeLinecap="round"
                                strokeLinejoin="round"

                            />
                        </svg>
                    </SmallBtn>
                </div>
            </div>

            {/* cards */}
            <div className='grid grid-cols-2 gap-1.5 md:gap-4 lg:flex justify-center items-center lg:gap-x-4 ' >

                {products.map((product) => (
                    <DiscountCard key={product.id} product={product} />
                ))}

            </div>

        </div>
    )
}

export default DiscountBox