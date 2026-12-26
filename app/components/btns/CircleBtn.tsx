import React, { type ReactNode } from "react";

type CircleBtnProps = {
    children: ReactNode;
    onClick?: () => void;
};

function CircleBtn({ children, onClick }: CircleBtnProps) {
    return (
        <button
            onClick={onClick}
            className="relative z-10 flex justify-center items-center md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-9.5 xl:h-9.5 rounded-full bg-primary80 hover:bg-primary70 text-primary10 cursor-pointer"
        >
            {children}
        </button>
    );
}

export default CircleBtn;