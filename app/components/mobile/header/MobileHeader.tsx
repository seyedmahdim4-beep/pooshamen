"use client";

import useToggle from "@/app/hooks/useToggle";
import MobileNav from "./MobileNav";
import Overlay from "../../Overlay";

function MobileHeader() {
    const [openMenu, setOpenMenu] = useToggle(false);

    return (
        <>
            <header className="block md:hidden">
                <div className="flex items-center justify-between m-4">
                    {/* hamberger menu */}
                    <div onClick={setOpenMenu} className="w-10 h-10">
                        <img src="/icons/menu.png" alt="" />
                    </div>

                    {/* logo */}
                    <div className="flex justify-center items-center gap-x-4">
                        <div className="w-14 h-14">
                            <img src="./icons/logo.svg" alt="logo" />
                        </div>
                        <h4 className="w-23 h-10.5 text-purple-title font-primary font-bold">
                            پوشامن
                        </h4>
                    </div>

                    {/* shopping basket */}
                    <div className="w-10 h-10">
                        <img src="./icons/shopping.svg" alt="" />
                    </div>
                </div>

                {/* seach box */}
                <div className="relative group mx-4">
                    <input
                        className="w-full h-8 pr-10 rounded-lg outline-2 outline-neutral40 focus:outline-primary50 font-primary font-medium text-sm leading-6 placeholder:text-neutral40 text-purple-title"
                        type="text"
                        placeholder="جست‌وجوی محصولات"
                    />

                    <svg
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral40 group-focus-within:text-primary80"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M20 11C20 15.9706 15.9706 20 11 20C6.02944 20 2 15.9706 2 11C2 6.02944 6.02944 2 11 2C15.9706 2 20 6.02944 20 11Z"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            stroke="currentColor"
                        />
                        <path
                            d="M18.9299 20.6898C19.4599 22.2898 20.6699 22.4498 21.5999 21.0498C22.4499 19.7698 21.8899 18.7198 20.3499 18.7198C19.2099 18.7098 18.5699 19.5998 18.9299 20.6898Z"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            stroke="currentColor"
                        />
                    </svg>
                </div>
            </header>

            <MobileNav openMenu={openMenu} setOpenMenu={setOpenMenu} />

            <Overlay openMenu={openMenu} setOpenMenu={setOpenMenu} />
        </>
    );
}

export default MobileHeader;