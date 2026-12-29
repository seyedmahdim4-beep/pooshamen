import React from "react";

type AdvertiseBannerProps = {
    img: string;
};

function AdvertiseBanner({ img }: AdvertiseBannerProps) {
    return (
        <div className="">
            <img src={img} alt="" className="shadow-l-xl" />
        </div>

    );
}

export default AdvertiseBanner;