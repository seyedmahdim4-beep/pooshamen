"use client";
import SmallBtn from "./components/SmallBtn";
import CircleBtn from "./components/CircleBtn";
import "./globals.css";
import useToggle from "./hooks/useToggle";



export default function RootLayout({ children }) {

  const [searchBtnOpen, setSearchBtnOpen] = useToggle(false);

  return (
    <html
      lang="fa"
      dir="rtl"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-[#F7F4EF]">
        {/* HEADER */}
        <header className="w-full">

          {/* anouncement */}
          <div className="w-full h-8 text-center leading-[28px] text-primary10 text-base font-primary font-semibold  bg-primary80 " >کالکشن جدید 1406 رسید</div>

          {/* main header */}

          <div className=" flex items-center justify-center gap-x-38.25 w-full h-28.5  ">

            {/* nav bar */}
            <nav className="flex justify-between gap-x-5 w-[421px] *:text-sm *:leading-6 *:font-primary *:font-semibold *:text-purple-title [&>a:hover]:text-primary90 *:transition-all *:delay-75 [&>a:hover]:font-bold ">

              <div className="relative group ">

                <a href="/" className="flex items-center gap-x-3 group hover:text-primary90 hover:font-bold transition-all delay-75 ">
                  دسته بندی محصولات
                  <img className="w-4 h-2 text-purple-title group-hover:text-primary80 rotate-90 group-hover:rotate-0 transition-all delay-75" src="/icons/Vector.svg" />
                </a>

                <div className="absolute flex items-center justify-center invisible group-hover:visible  py-2.5 mr-20 mt-1.5 w-30 border-2 border-primary80 rounded-lg shadow-xl cursor-pointer transition-all delay-75 ">

                  <ul className="flex flex-col gap-y-2   *:text-xs *:hover:font-bold *:hover:text-primary80  transition-all delay-75  ">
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
            <div className="flex items-center gap-x-4 w-53 h-18.5">
              <img className="w-18.5 h-18.5" src="./icons/logo.svg" />

              <div className="w-32.5 h-6 text-[38px] font-primary font-semibold leading-6 text-purple-title ">پوشامن</div>
            </div>
            {/* header btns */}
            <div className="flex items-center justify-center  *:transition-all duration-400 *:delay-75" >

              <div className={`transition-transform duration-400 ease-in ${searchBtnOpen ? "translate-x-28" : "-translate-x-20"
                } z-20 `}>
                <CircleBtn>
                  <img src="/icons/heart.svg" />
                </CircleBtn>
              </div>


              {/* search box */}
              <div className="relative flex items-center justify-center w-60 py-0">

                <div className={`absolute left-27  bg-amber-100 rounded-3xl h-9.5 overflow-hidden transition-all duration-500 ease-in ${searchBtnOpen ? "w-60" : "w-0"
                  }`}>

                  <input className="rounded-3xl h-9.5 w-full bg-amber-100  focus:outline-primary80 pr-3 pb-0.75 font-primary text-purple-title text-sm" type="text" placeholder="جست و جو کنید..." />
                </div>


                <CircleBtn onClick={setSearchBtnOpen} ><img className="" src="/icons/search-normal.svg" /></CircleBtn>

              </div>


              <div className="-mr-20 ml-10">
                <CircleBtn><img className="" src="/icons/shopping-cart.svg" /></CircleBtn>
              </div>

              <div>
                <SmallBtn className="flex items-center justify-center text-primary10 bg-primary80   hover:bg-primary70 rounded-lg  ">

                  <img className="w-6 h-6" src="icons/profile.svg" />
                  ورود / ثبت نام

                </SmallBtn>
              </div>


            </div>

          </div>
        </header>

        <main>{children}</main>


      </body>
    </html>
  );
}
