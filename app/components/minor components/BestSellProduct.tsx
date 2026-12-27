
import React from 'react'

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
};

function BestSellProduct({ product }: { product: Product }) {

    return (
        <div className='flex flex-col items-center justify-center gap-y-4 bg-neutral20 rounded-2xl shadow-[0_0_8px_1px_#00000040] py-6 px-4'>

            <img src={product.image} alt={product.title} />

            <div className='flex justify-between items-center gap-x-2 *:cursor-pointer'>

                {/* gradients */}

                {product.extraColors > 0 && (
                    <span>+{product.extraColors}</span>
                )}

                {product.colors.map((color, index) => (

                    <div
                        key={index}
                        title={color.name}
                        style={{ backgroundColor: color.hex }}
                        className='w-4 h-4 rounded-md border border-neutral60'
                    />

                ))}

            </div>

            <div className='font-extrabold text-lg leading-7 text-primary90 line-clamp-1'>
                {product.title}
            </div>

            <div className='font-semibold text-lg leading-8 text-neutral60'>
                {product.category}
            </div>

            <div className='flex items-center justify-between gap-x-2 font-semibold text-sm leading-6'>

                <div className='text-[#bbbbbb]'>
                    {product.oldPrice.toLocaleString('en-US').replaceAll(',', '/')}
                    <span> تومان</span>
                </div>

                <div className='text-primary80'>
                    {product.price.toLocaleString('en-US').replaceAll(',', '/')}
                    <span> تومان</span>
                </div>

            </div>

        </div>
    )
}

export default BestSellProduct