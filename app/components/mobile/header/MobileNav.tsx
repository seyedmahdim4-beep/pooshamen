"use client";

import useToggle from "@/app/hooks/useToggle";
import React from "react";
import SmallBtn from "../../btns/SmallBtn";

type MobileNavProps = {
    openMenu: boolean;
    setOpenMenu: () => void;
};

function MobileNav({ openMenu, setOpenMenu }: MobileNavProps) {
    const [openNavbar, setOpenNavbar] = useToggle(false);

    return (
        <div
            className={`fixed bottom-0 min-h-screen overflow-y-scroll top-0 ${
                openMenu ? "-right-2" : "-right-100"
            } transition-all duration-700 ease-out bg-[#F7F4EF] z-20`}
        >
            <div className="flex justify-center items-center gap-x-2 h-14 mt-4">
                <div className="w-16 h-16">
                    <img src="./icons/logo.svg" alt="logo" />
                </div>

                <h4 className="text-[28px] text-purple-title font-primary font-bold">
                    پوشامن
                </h4>

                <div onClick={setOpenMenu} className="mr-10">
                    <img
                        className="w-10 w-10"
                        src="/icons/close-square.svg"
                        alt=""
                    />
                </div>
            </div>

            {/* nav */}
            <nav className="flex flex-col gap-y-5 mx-8 my-14 font-primary font-semibold text-lg leading-8 text-purple-title">
                <div>
                    <a className="flex items-center gap-x-6" href="#">
                        دسته بندی محصولات

                        <div onClick={setOpenNavbar}>
                            <img
                                className={`transition-transform duration-300 ease-in-out ${
                                    openNavbar ? "rotate-0" : "rotate-90"
                                }`}
                                src="./icons/vector.svg"
                                alt=""
                            />
                        </div>
                    </a>

                    <nav
                        className={`flex flex-col gap-y-2 font-primary text-primary90 mr-9 transition-all duration-300 ease-in-out overflow-hidden ${
                            openNavbar
                                ? "max-h-60 opacity-100 my-4"
                                : "max-h-0 opacity-0 my-0"
                        }`}
                    >
                        <a href="#">هودی</a>
                        <a href="#">تیشرت</a>
                        <a href="#">دورس</a>
                        <a href="#">کاپشن</a>
                        <a href="#">ست</a>
                        <a href="#">شلوار</a>
                    </nav>
                </div>

                <a href="#">فروشگاه</a>
                <a href="#"> درباره ما </a>
                <a href="#"> تماس با ما</a>
                <a href="#">وبلاگ </a>

                <a className="flex items-center gap-x-4" href="#">
                    <svg
                        className="w-8 h-8"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M12.16 10.87C12.06 10.86 11.94 10.86 11.83 10.87C9.45 10.79 7.56 8.84 7.56 6.44C7.56 3.99 9.54 2 12 2C14.45 2 16.44 3.99 16.44 6.44C16.43 8.84 14.54 10.79 12.16 10.87Z"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            stroke="#172033"
                        />
                        <path
                            d="M7.16 14.56C4.74 16.18 4.74 18.82 7.16 20.43C9.91 22.27 14.42 22.27 17.17 20.43C19.59 18.81 19.59 16.17 17.17 14.56C14.43 12.73 9.92 12.73 7.16 14.56Z"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            stroke="#172033"
                        />
                    </svg>

                    <div>حساب کاربری</div>
                </a>

                <a className="flex items-center gap-x-4" href="#">
                    <div>
                        <img src="/icons/call-calling.svg" alt="" />
                    </div>
                    <div>پشتیبانی:35283027-017</div>
                </a>
            </nav>

            <div className="mb-10">
                <SmallBtn className="bg-primary70 h-10.5 text-primary10 px-10 mr-15 py-1.25 leading-7.5 rounded-md">
                    ورود | ثبت نام
                </SmallBtn>
            </div>
        </div>
    );
}

export default MobileNav;