import React from 'react'
import Slider from './Slider'
import SignatureLines from './SignatureLines'
import WashOptions from './WashOptions'
import SignatureFragrances from './SignatureFragrances'
import PackagingOptions from './PackagingOptions'
import HowItWorks from './HowItWorks'
import ClientTestimonials from './ClientTestimonials'
import AkoyaClub from './AkoyaClub'

const HomePage = () => {
  return (
    <div>
      <Slider/>
      <SignatureLines/>
      <WashOptions/>
      <SignatureFragrances/>
      <PackagingOptions/>
      <HowItWorks/>
      <ClientTestimonials/>
      <AkoyaClub/>
    </div>
  )
}

export default HomePage
