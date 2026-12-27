import React from "react";
import CategoryBanner from "./minor components/CategoryBanner";

type Banner = {
    id: number;
    title: string;
    btn1: string;
    btn2: string;
    img: string;
};

const banners: Banner[] = [
    {
        id: 1,
        title: "ست مردانه پوشامن",
        btn1: "استایل آماده",
        btn2: "راحت و هماهنگ",
        img: "./images/banner/Rectangle 3.png",
    },
    {
        id: 2,
        title: "دورس",
        btn1: "بیسیک و شیک",
        btn2: "استایل مینیمال",
        img: "./images/banner/Rectangle 4.png",
    },
    {
        id: 3,
        title: "تیشرت",
        btn1: "خنک و راحت",
        btn2: "بیسیک روزانه",
        img: "./images/banner/Rectangle 6.png",
    },
    {
        id: 4,
        title: "هودی",
        btn1: "استایل کژوال",
        btn2: "روزمره",
        img: "./images/banner/Rectangle 5.png",
    },
    {
        id: 5,
        title: "بلوز",
        btn1: "سبک و خوش فرم",
        btn2: "خوش پوش و راحت",
        img: "./images/banner/Rectangle 7.png",
    },
];

function CategoryBanners() {
    return (
        <div className="container flex flex-col justify-center items-center my-14 gap-y-8.5">
            {/* title */}
            <div className="flex flex-col gap-y-4 items-center justify-center">
                <h5 className="text-2xl leading-9 text-primary90">
                    کمد لباست رو حرفه‌ای بچین
                </h5>

                <div className="font-semibold text-base leading-7 text-primary90 text-center px-4 ">
                    از هودی‌های گرم تا تیشرت‌های پنبه‌ای؛ هر چیزی که برای یک
                    استایل خاص نیاز داری
                </div>
            </div>

            {/* category banners */}
            <div className="grid grid-cols-2 xl:grid-cols-3  gap-2 lg:gap-6 px-3 ">
                {banners.map((banner) => (
                    <CategoryBanner
                        key={banner.id}
                        banner={banner}
                        className={banner.id === 1 ? "row-span-2" : ""}
                    />
                ))}
            </div>
        </div>
    );
}

export default CategoryBanners;