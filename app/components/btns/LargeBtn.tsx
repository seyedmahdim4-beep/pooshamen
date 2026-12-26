import React, { type ReactNode } from "react";

type LargeBtnProps = {
    children: ReactNode;
    className?: string;
};

function LargeBtn({ children, className = "" }: LargeBtnProps) {
    return (
        <button
            className={`w-auto h-22.5 py-2.5 px-6 text-[32px] font-primary font-bold leading-[58px] ${className}`}
        >
            {children}
        </button>
    );
}

export default LargeBtn;