import React, { type ReactNode } from "react";

type CategoryBtnProps = {
    children: ReactNode;
};

function CategoryBtn({ children }: CategoryBtnProps) {
    return (
        <button className="rounded-full border border-neutral10/20 bg-neutral30/20 px-2.5 sm:px-5 py-0.5 text-neutral10 text-xs sm:text-lg leading-5.5 sm:leading-8 backdrop-blur-md shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)] transition-all duration-300 hover:bg-white/25">
            {children}
        </button>
    );
}

export default CategoryBtn;