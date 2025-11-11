import Link from 'next/link'
import React from 'react'

const About = () => {
  return (
    <>
        <section id="about">
               <div className="bannerImage relative">
                <Link href={"bannerlogo"}>
                  <img src="/Rectangle 1.png" alt="" />
                </Link>
                <div className="overlay absolute top-0 left-0 ">
                    <img src="/Container.png" alt="" />
                </div>
               </div>
               <div className="container">
                  <div className="bannerCard mt-[120px] mb-[120px] flex justify-between items-center">
                <div className="singelCard1 p-8 w-[648px] h-[266px] rounded-4 bg-[#F9FAFB]">
                    <div className="cardIcon w-[52px] h-[52px] rounded-[12px] bg-[#2e7d323f] flex justify-center items-center">
                        <img src="/Icon.png" alt="" />
                    </div>
                    <div className="cardContent">
                        <h2 className='mt-12 text-8 font-semibold font-primary'>Our Mission</h2>
                        <p className='mt-4 font-normal text-[16px] font-primary text-[#4A5565]'>To deliver innovative, cost-effective, and eco-friendly construction solutions that empower communities and create lasting value for our clients.</p>
                    </div>
                </div>

                  <div className="singelCard2 p-8 w-[648px] h-[266px] rounded-4 bg-[#F9FAFB]">
                    <div className="cardIcon w-[52px] h-[52px] rounded-[12px] bg-[#2e7d323f] flex justify-center items-center">
                        <img src="/Icon (1).png" alt="" />
                    </div>
                    <div className="cardContent">
                        <h2 className='mt-12 text-8 font-semibold font-primary'>Our Vision</h2>
                        <p className='mt-4 font-normal text-[16px] font-primary text-[#4A5565]'>To deliver innovative, cost-effective, and eco-friendly construction solutions that empower communities and create lasting value for our clients.</p>
                    </div>
                </div>
               </div>
               </div>
             
        </section>
    </>
  )
}

export default About