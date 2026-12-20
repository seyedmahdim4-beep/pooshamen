"use client"
import React from 'react'
import HeroSection from './components/HeroSection'
import Trust from './components/Trust'
import ProdutsBox from './components/NewProductsBox'

function page() {
    return (
        <div>
            <HeroSection />
            <ProdutsBox/>
            <Trust />
        </div>
    )
}

export default page
