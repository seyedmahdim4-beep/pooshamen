
"use client";

import React from 'react'

type OverlayProps = {
    openMenu: boolean;
    setOpenMenu: () => void;
}

function Overlay({ openMenu, setOpenMenu }: OverlayProps) {
    return (
        <div
            onClick={setOpenMenu}
            className={`${openMenu ? "fixed" : "hidden"} transition-all w-screen min-h-screen bottom-0 right-0 top-0 bg-[#00000099] z-0`}
        ></div>
    )
}

export default Overlay
