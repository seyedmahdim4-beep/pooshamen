
"use client";

import type { ReactNode } from "react";
import SmallBtn from "./components/btns/SmallBtn";
import CircleBtn from "./components/btns/CircleBtn";
import "./globals.css";
import useToggle from "./hooks/useToggle";
import MobileHeader from "./components/mobile/header/MobileHeader";
import Footer from "./components/Footer";

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {

  const [searchBtnOpen, setSearchBtnOpen] = useToggle(false);

  return (
    <html
      lang="fa"
      dir="rtl"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-[#F7F4EF]">
        {/* desktop HEADER */}
        <header className="w-full">

          {/* anouncement */}
          <div className="hidden md:block w-full h-8 text-center leading-[28px] text-primary10 text-base font-primary font-semibold bg-primary80">
            کالکشن جدید 1406 رسید
          </div>

          {/* main header */}
          <div className="hidden md:flex items-center justify-center md:gap-x-5 lg:gap-x-9 xl:gap-x-19 h-28.5">

            {/* nav bar */}
            <nav className="flex justify-between md:gap-x-1 lg:gap-x-5 w-94 lg:w-[421px] md:text-xs lg:*:text-sm *:leading-6 *:font-primary *:font-semibold *:text-purple-title [&>a:hover]:text-primary90 *:transition-all *:delay-75 [&>a:hover]:font-bold">

              <div className="relative group">

                <a href="/" className="flex items-center md:gap-x-1 lg:gap-x-3 group hover:text-primary90 hover:font-bold transition-all delay-75">
                  دسته بندی محصولات
                  <img className="md:w-3 md:h-1.5 lg:w-4 lg:h-2 text-purple-title group-hover:text-primary80 rotate-90 group-hover:rotate-0 transition-all delay-75" src="/icons/Vector.svg" />
                </a>

                <div className="absolute flex items-center justify-center invisible group-hover:visible py-2.5 mr-20 mt-1.5 w-30 border-2 border-primary80 rounded-lg shadow-xl cursor-pointer transition-all delay-75">

                  <ul className="flex flex-col gap-y-2 *:text-xs *:hover:font-bold *:hover:text-primary80 transition-all delay-75">
                    <li>هودی</li>
                    <li>تیشرت</li>
                    <li>دورس</li>
                    <li>کاپشن</li>
                    <li>ست</li>
                    <li>شلوار</li>
                  </ul>
                </div>

              </div>

              <a href="/">فروشگاه</a>
              <a href="/">درباره ما</a>
              <a href="/">تماس با ما</a>
              <a href="/">وبلاگ</a>
            </nav>

            {/* logo */}
            <div className="flex items-center lg:gap-x-2 xl:gap-x-4 xl:w-53 xl:h-18.5">
              <img className="lg:w-14 lg:h-14 xl:w-18.5 xl:h-18.5" src="/icons/logo.svg" />

              <div className="lg:w-20 lg:h-6 xl:w-32.5 xl:h-6 lg:text-[25px] xl:text-[38px] font-primary font-semibold leading-6 text-purple-title">
                پوشامن
              </div>
            </div>

            {/* header btns */}
            <div className="flex items-center justify-center gap-x-1 lg:gap-x-3 xl:gap-x-5 *:transition-all duration-400 *:delay-75">

              {/* search box */}
              <div className="relative flex items-center justify-center w-fit py-0">

                <div className={`absolute left-10 bg-amber-100 rounded-3xl h-9.5 overflow-hidden transition-all duration-500 ease-in ${searchBtnOpen ? "w-60" : "w-0"}`}>

                  <input
                    className="rounded-3xl h-9.5 w-full bg-amber-100 focus:outline-primary80 pr-3 pb-0.75 font-primary text-purple-title text-sm"
                    type="search"
                    placeholder="جست و جو کنید..."
                  />
                </div>

                <CircleBtn onClick={setSearchBtnOpen}>
                  <img src="/icons/search-normal.svg" />
                </CircleBtn>

              </div>

              <div className="transition-transform duration-400 ease-in z-20">
                <CircleBtn>
                  <img src="/icons/heart.svg" />
                </CircleBtn>
              </div>

              <div>
                <CircleBtn>
                  <img src="/icons/shopping-cart.svg" />
                </CircleBtn>
              </div>
            </div>

            <div>
              <SmallBtn className="flex items-center justify-between text-primary10 md:text-xs lg:text-sm bg-primary80 hover:bg-primary70 rounded-lg">
                <img className="lg:w-5 lg:h-5 xl:w-6 xl:h-6" src="/icons/profile.svg" />
                ورود / ثبت نام
              </SmallBtn>
            </div>

          </div>
        </header>

        {/* mobile HEADER */}
        <MobileHeader />

        <main>{children}</main>

        {/* FOOTER */}

        <Footer />

      </body>
    </html>
  );
}
