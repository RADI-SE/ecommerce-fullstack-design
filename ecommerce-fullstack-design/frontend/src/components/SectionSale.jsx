import React from 'react'
import Countdown from '../components/cards/Countdown'
function SectionSale() {
  return (
    <div className='w-full h-[240px] p-4 mt-4'>
       <Countdown targetDate="2026-02-20T23:59:59" />
    </div>
  )
}

export default SectionSale