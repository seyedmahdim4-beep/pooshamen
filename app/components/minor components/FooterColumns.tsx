import React from 'react'

type FooterColumnsProps = {
    title: string;
    items: string[];
};

function FooterColumns({ title, items }: FooterColumnsProps) {
    return (
        <div>
            <h6 className='text-xl leading-7.5 text-primary90 mb-8'>
                {title}
            </h6>

            <div className='flex flex-col gap-y-4 text-neutral70  text-lg leading-8 '>
                {items.map((item, index) => (
                    <a className='hover:text-primary90 cursor-pointer whitespace-pre-line md:whitespace-normal' key={index}>{item}</a>
                ))}
            </div>
        </div>
    )
}

export default FooterColumns