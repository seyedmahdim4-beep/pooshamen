import React from "react";
import AdvertiseBanner from "./minor components/AdvertiseBanner";

type Banner = {
    id: number;
    img: string;
};

const Banners: Banner[] = [
    {
        id: 1,
        img: "/images/banner/Rectangle 1.png",
    },
    {
        id: 2,
        img: "/images/banner/Rectangle 2.png",
    },
];

function AdvertiseContainer() {
    return (
        <div className="container flex flex-col sm:flex-row  items-center justify-between  gap-y-2 xl:gap-6 ">
            {Banners.map((banner) => (
                <AdvertiseBanner key={banner.id} img={banner.img} />
            ))}
        </div>
    );
}

export default AdvertiseContainer;