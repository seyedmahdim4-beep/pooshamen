
"use client";

import React from 'react'
import HeroSection from './components/HeroSection'
import Trust from './components/Trust'
import ProdutsBox from './components/ProdutsBox'
import DiscountBox from './components/DiscountBox';
import CategoryBanners from './components/CategoryBanners';
import BestSellsBox from './components/BestSellsBox';
import AdvertiseContainer from './components/AdvertiseContainer';
import ArticlesContainer from './components/ArticlesContainer';

function Page() {
    return (
        <div>
            <HeroSection />
            <ProdutsBox />
            <Trust />
            <DiscountBox/>
            <CategoryBanners/>
            <BestSellsBox/>
            <AdvertiseContainer/>
            <ArticlesContainer/>
        </div>
    )
}

export default Page
