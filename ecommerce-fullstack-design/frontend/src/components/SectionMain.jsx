import React from 'react'
import CategoryMenu from './menu/CategoryMenu'
import MainBanner from './banner/MainBanner'
import UserCard from './cards/UserCard'
import OfferCard from './cards/OfferCard'

function SectionMain() {
    return (
        <div className="Section-Main w-full flex flex-row items-start px-4 gap-3">
            <CategoryMenu
                categories={[
                    "Automobiles",
                    "Clothes and wear",
                    "Home interiors",
                    "Computer and tech",
                    "Tools, equipment",
                    "Sports and outdoor",
                    "Animal and pets",
                    "Machinery tools",
                    "More category",
                ]}
            />

            <MainBanner />
            <div className="flex flex-col gap-2 w-[200px] h-full pl-2">
                <UserCard />
                <OfferCard
                    title="Get US $10 off"
                    line1="with a new"
                    line2="supplier"
                    bgColor="bg-rose-500"
                />
                <OfferCard
                    title="Send quotes"
                    line1="with supplier"
                    line2="preferences"
                    bgColor="bg-teal-400"
                />
            </div>
        </div>
    )
}

export default SectionMain