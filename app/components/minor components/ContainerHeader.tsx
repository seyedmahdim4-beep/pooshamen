
import React from 'react'

type ContainerHeaderProps = {
    title: string;
    className?: string;
}

function ContainerHeader({ title,className  }: ContainerHeaderProps) {
    return (
        <div className={`container flex items-center justify-between text-primary90 ${className} `}>

            <h6 className='text-base sm:text-xl leading-6 sm:leading-7.5'>
                {title}
            </h6>

            <div className='flex items-center justify-between gap-x-1'>
                <div className='font-semibold text-sm sm:text-base leading-6 sm:leading-7.5'>
                    مشاهده همه
                </div>

                <svg
                    className='w-4 h-4 rotate-90 stroke-primary90'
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

            </div>

        </div>
    )
}

export default ContainerHeader
