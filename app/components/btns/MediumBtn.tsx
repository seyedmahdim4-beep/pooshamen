import type { ReactNode } from "react";

type MediumBtnProps = {
    children: ReactNode;
    className?: string;
};

function MediumBtn({ children, className = "" }: MediumBtnProps) {
    return (
        <button className={`w-auto h-42 py-2 px-4 leading-7 text-2xl font-primary font-bold ${className}`}>
            {children}
        </button>
    );
}

export default MediumBtn;