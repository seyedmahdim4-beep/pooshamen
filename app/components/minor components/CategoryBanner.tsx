import React from "react";
import CategoryBtn from "./CategoryBtn";

type CategoryBannerProps = {
    banner: {
        id: number;
        title: string;
        btn1: string;
        btn2: string;
        img: string;
    };
    className?: string;
};

function CategoryBanner({ banner, className }: CategoryBannerProps) {
    return (
        <div className={`relative rounded-[20px] ${className || ""}`}>
            <img
                className="w-full h-full"
                src={banner.img}
                alt={banner.title}
            />

            <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 flex flex-col gap-y-2 sm:gap-y-4">
                <h6 className="text-lg sm:text-xl leading-8 sm:leading-7.5 text-neutral10">
                    {banner.title}
                </h6>

                <div className="flex flex-wrap items-center gap-y-2 gap-x-1 md:gap-x-4">
                    <CategoryBtn>{banner.btn1}</CategoryBtn>
                    <CategoryBtn>{banner.btn2}</CategoryBtn>
                </div>
            </div>
        </div>
    );
}

export default CategoryBanner;