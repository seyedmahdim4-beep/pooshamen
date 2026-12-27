
import React from 'react'
import ContainerHeader from './minor components/ContainerHeader'
import ProductCard from './minor components/ProductCard'

type Product = {
    id: number;
    title: string;
    category: string;
    price: number;
    oldPrice: number;
    image: string;
    colors: {
        name: string;
        hex: string;
    }[];
    extraColors: number;
}

function BestSellsBox() {

    const products: Product[] = [
        {
            id: 1,
            title: "ست تیشرت یقه دار و شلوار کبریتی",
            category: "ست مردانه",
            price: 1399000,
            oldPrice: 1550000,
            image: "/images/products/kebriti.png",
            colors: [
                { name: "مشکی", hex: "#000000" },
                { name: "کرم", hex: "#E8DDC9" },
                { name: "سرمه‌ای", hex: "#09264B" },
            ],
            extraColors: 0,
        },
        {
            id: 2,
            title: "تیشرت مراکشی کبریتی پنبه لاکرا",
            category: "تیشرت",
            price: 799000,
            oldPrice: 860000,
            image: "/images/products/sabz.png",
            colors: [
                { name: "نسکافه‌ای", hex: "#A58B7C" },
                { name: "سفید", hex: "#FFFFFF" },
                { name: "سبز", hex: "#00B52B" },
            ],
            extraColors: 3,
        },
        {
            id: 3,
            title: "دورس سه نخ ساده بیسیک",
            category: "دورس",
            price: 1399000,
            oldPrice: 1550000,
            image: "/images/products/abi.png",
            colors: [
                { name: "سبزآبی", hex: "#07877E" },
                { name: "سبز فسفری", hex: "#83D83D" },
                { name: "آبی", hex: "#2998E8" },
            ],
            extraColors: 3,
        },
        {
            id: 4,
            title: "هودی سه نخ بیسیک",
            category: "هودی",
            price: 1499000,
            oldPrice: 1599000,
            image: "/images/products/3nakh.png",
            colors: [
                { name: "نسکافه‌ای", hex: "#A58B7C" },
                { name: "سفید", hex: "#FFFFFF" },
                { name: "سبز فسفری", hex: "#83D83D" },
            ],
            extraColors: 2,
        },
    ];

    return (
        <div className='container flex flex-col items-center gap-y-8 my-20 px-4 xl:px-0'>
            <ContainerHeader title={'پرفروش ترین های پوشامن'} />

            <div className='grid md:grid-cols-2 lg:grid-cols-3 xl:flex justify-between items-center gap-2.5 md:gap-6'>
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

        </div>
    )
}

export default BestSellsBox