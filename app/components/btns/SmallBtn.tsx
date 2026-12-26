import React, { type ReactNode } from "react";

type SmallBtnProps = {
    children: ReactNode;
    className?: string;
};

function SmallBtn({ children, className = "" }: SmallBtnProps) {
    return (
        <button className={`flex items-center justify-center h-14.5 p-2 font-primary leading-7.5 cursor-pointer ${className}`}>
            {children}
        </button>
    );
}

export default SmallBtn;