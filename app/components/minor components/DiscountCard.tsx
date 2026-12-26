import React from 'react'

type Product = {
    id: number;
    title: string;
    category: string;
    price: number;
    oldPrice: number;
    discount:string
    image: string;
    colors: {
        name: string;
        hex: string;
    }[];
    extraColors: number;
};

function DiscountCard({ product }: { product: Product }) {
    return (
        <div className='relative flex flex-col items-center justify-center gap-y-4 bg-neutral20 rounded-2xl shadow-[0_0_8px_1px_#00000040] p-1.5 sm:p-3.75'>

        <div className='absolute top-3 right-3 flex items-center justify-center rounded-full w-11 h-11 bg-primary90 text-xs text-white'>{product.discount}</div>

            <img className='w-40 h-40 sm:w-52.75 sm:h-52.75' src={product.image} alt={product.title} />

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

            <div className='font-medium text-sm leading-6 text-primary90 line-clamp-1'>
                {product.title}
            </div>

            <div className='font-medium text-sm leading-6 text-neutral60'>
                {product.category}
            </div>

            <div className='flex items-center justify-between gap-x-4 sm:gap-x-2 font-medium  *:text-sm *:leading-6'>

                <div className='text-[#bbbbbb]'>
                    {product.oldPrice.toLocaleString('en-US').replaceAll(',', '/')}
                    <span className='hidden sm:inline'> تومان</span>
                </div>

                <div className='text-primary80'>
                    {product.price.toLocaleString('en-US').replaceAll(',', '/')}
                    <span  className='hidden sm:inline'> تومان</span>
                </div>

            </div>

        </div>
    )
}

export default DiscountCard