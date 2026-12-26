
"use client";

import React from 'react'
import HeroSection from './components/HeroSection'
import Trust from './components/Trust'
import ProdutsBox from './components/ProdutsBox'
import DiscountBox from './components/DiscountBox';

function Page() {
    return (
        <div>
            <HeroSection />
            <ProdutsBox />
            <Trust />
            <DiscountBox/>
        </div>
    )
}

export default Page
