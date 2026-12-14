
import SmallBtn from "./components/SmallBtn";
import CircleBtn from "./components/CircleBtn";
import "./globals.css";



export default function RootLayout({ children }) {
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

            <div className="flex items-center gap-x-4 w-53 h-18.5">
              <img className="w-18.5 h-18.5" src="./icons/logo.svg" />

              <div className="w-32.5 h-6 text-[38px] font-primary font-semibold leading-6 text-purple-title ">پوشامن</div>
            </div>

            <div className="flex items-center justify-center gap-x-4 *:hover:bg-primary70 *:transition-all duration-400 *:delay-75" >
              <CircleBtn><img className="" src="/icons/heart.svg" /></CircleBtn>
              <CircleBtn><img className="" src="/icons/search-normal.svg" /></CircleBtn>
              <CircleBtn><img className="" src="/icons/shopping-cart.svg" /></CircleBtn>

              <SmallBtn className="flex items-center justify-center text-primary10 bg-primary80 rounded-lg ">

                <img className="w-6 h-6" src="icons/profile.svg" />
                ورود / ثبت نام

              </SmallBtn>

            </div>

          </div>
        </header>

        <main>{children}</main>


      </body>
    </html>
  );
}
