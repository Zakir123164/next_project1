import Link from 'next/link'
import React from 'react'

const About = () => {
  return (
    <>
      <section id="about">
        {/* Banner Section */}
        <div className="bannerImage relative bg-cover bg-center bg-no-repeat">
          <Link href={"bannerlogo"}>
            {/* The image is assumed to be large and should cover the banner area */}
            <img src="/Rectangle 1.png" alt="Banner background" className="w-full h-auto" />
          </Link>
          <div className="overlay absolute top-0 left-0 w-full h-full">
            {/* Overlay image - ensure this image is designed to be a full-size overlay (e.g., semi-transparent color) */}
            <img src="/Container.png" alt="Overlay" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Mission & Vision Cards Section */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bannerCard mt-12 mb-12 sm:mt-[80px] sm:mb-[80px] lg:mt-[120px] lg:mb-[120px] 
                        flex flex-col lg:flex-row justify-between items-center space-y-8 lg:space-y-0 lg:space-x-8">
            
            {/* Single Card 1: Our Mission */}
            <div className="singelCard1 p-6 sm:p-8 w-full lg:w-1/2 min-h-[266px] rounded-[15px] bg-[#F9FAFB] shadow-md">
              <div className="cardIcon w-[52px] h-[52px] rounded-[13px] bg-[#2e7d3220] flex justify-center items-center">
                <img src="/Icon.png" alt="Mission Icon" />
              </div>
              <div className="cardContent">
                <h2 className='mt-6 sm:mt-8 md:mt-12 text-2xl sm:text-3xl font-semibold font-primary'>Our Mission</h2>
                <p className='mt-3 sm:mt-4 font-normal text-base font-primary text-[#4A5565]'>To deliver innovative, cost-effective, and eco-friendly construction solutions that empower communities and create lasting value for our clients.</p>
              </div>
            </div>

            {/* Single Card 2: Our Vision */}
            <div className="singelCard2 p-6 sm:p-8 w-full lg:w-1/2 min-h-[266px] rounded-[15px] bg-[#F9FAFB] shadow-md">
              <div className="cardIcon w-[52px] h-[52px] rounded-[13px] bg-[#2e7d3220] flex justify-center items-center">
                <img src="/Icon (1).png" alt="Vision Icon" />
              </div>
              <div className="cardContent">
                <h2 className='mt-6 sm:mt-8 md:mt-12 text-2xl sm:text-3xl font-semibold font-primary'>Our Vision</h2>
                {/* Note: Vision description is identical to Mission in the original code, kept as is. */}
                <p className='mt-3 sm:mt-4 font-normal text-base font-primary text-[#4A5565]'>To deliver innovative, cost-effective, and eco-friendly construction solutions that empower communities and create lasting value for our clients.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Core Values Section */}
        <div className="corePart w-full bg-[#F9FAFB] py-16 sm:py-20 lg:py-[100px]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">

            {/* Core Values Heading */}
            <div className="coreHead text-center">
              <h2 className='mb-3 font-bold font-primary text-3xl sm:text-4xl lg:text-5xl text-[#09231E]'>Our Core Values</h2>
              <p className='mb-10 sm:mb-16 lg:mb-20 font-normal font-primary text-base sm:text-lg text-[#4A5565]'>The principles that guide everything we do</p>
            </div>

            {/* Core Values Cards - Grid Layout for Responsiveness */}
            <div className="coreCardsGrid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              
              {/* Card 1: Sustainability */}
              <div className="coreSingelCard_One w-full min-h-[252px] rounded-[15px] bg-[#ffffff] p-6 sm:p-8 shadow-md">
                <div className="coreIcon w-12 h-12 bg-[#2e7d3220] rounded-[13px] flex justify-center items-center">
                  <img src="/coreicon1.png" alt="Sustainability Icon" />
                </div>
                <h2 className='mt-6 sm:mt-8 mb-3 sm:mb-4 font-bold font-primary text-lg sm:text-xl text-[#09231E]'>Sustainability</h2>
                <p className='font-normal font-primary text-base text-[#4A5565]'>Eco-friendly practices for a better tomorrow</p>
              </div>

              {/* Card 2: Timely Delivery */}
              <div className="coreSingelCard_Tow w-full min-h-[252px] rounded-[15px] bg-[#ffffff] p-6 sm:p-8 shadow-md">
                <div className="coreIcon w-12 h-12 bg-[#2e7d3220] rounded-[13px] flex justify-center items-center">
                  <img src="/coreIcon2.png" alt="Timely Delivery Icon" />
                </div>
                <h2 className='mt-6 sm:mt-8 mb-3 sm:mb-4 font-bold font-primary text-lg sm:text-xl text-[#09231E]'>Timely Delivery</h2>
                <p className='font-normal font-primary text-base text-[#4A5565]'>Meeting deadlines without compromise</p>
              </div>

              {/* Card 3: Quality Assurance */}
              <div className="coreSingelCard_Three w-full min-h-[252px] rounded-[15px] bg-[#ffffff] p-6 sm:p-8 shadow-md">
                <div className="coreIcon w-12 h-12 bg-[#2e7d3220] rounded-[13px] flex justify-center items-center">
                  <img src="/coreIcon3.png" alt="Quality Assurance Icon" />
                </div>
                <h2 className='mt-6 sm:mt-8 mb-3 sm:mb-4 font-bold font-primary text-lg sm:text-xl text-[#09231E]'>Quality Assurance</h2>
                <p className='font-normal font-primary text-base text-[#4A5565]'>Excellence in every detail</p>
              </div>

              {/* Card 4: Expert Team */}
              <div className="coreSingelCard_Four w-full min-h-[252px] rounded-[15px] bg-[#ffffff] p-6 sm:p-8 shadow-md">
                <div className="coreIcon w-12 h-12 bg-[#2e7d3220] rounded-[13px] flex justify-center items-center">
                  <img src="/coreIcon4.png" alt="Expert Team Icon" />
                </div>
                <h2 className='mt-6 sm:mt-8 mb-3 sm:mb-4 font-bold font-primary text-lg sm:text-xl text-[#09231E]'>Expert Team</h2>
                <p className='font-normal font-primary text-base text-[#4A5565]'>Skilled professionals at your service</p>
              </div>

              {/* Second row of cards starts here (no need for corecardpart_2, the grid handles it) */}
              {/* Card 5: Innovation */}
              <div className="coreSingelCard_Five w-full min-h-[252px] rounded-[15px] bg-[#ffffff] p-6 sm:p-8 shadow-md">
                <div className="coreIcon w-12 h-12 bg-[#2e7d3220] rounded-[13px] flex justify-center items-center">
                  <img src="/coreIcon5.png" alt="Innovation Icon" />
                </div>
                <h2 className='mt-6 sm:mt-8 mb-3 sm:mb-4 font-bold font-primary text-lg sm:text-xl text-[#09231E]'>Innovation</h2>
                <p className='font-normal font-primary text-base text-[#4A5565]'>Embracing new technologies and construction methods.</p>
              </div>

              {/* Card 6: Safety */}
              <div className="coreSingelCard_Six w-full min-h-[252px] rounded-[15px] bg-[#ffffff] p-6 sm:p-8 shadow-md">
                <div className="coreIcon w-12 h-12 bg-[#2e7d3220] rounded-[13px] flex justify-center items-center">
                  <img src="/coreIcon6.png" alt="Safety Icon" />
                </div>
                <h2 className='mt-6 sm:mt-8 mb-3 sm:mb-4 font-bold font-primary text-lg sm:text-xl text-[#09231E]'>Safety</h2>
                <p className='font-normal font-primary text-base text-[#4A5565]'>Prioritizing the well-being of our team and communities.</p>
              </div>

              {/* Card 7: Collaboration */}
              <div className="coreSingelCard_Seven w-full min-h-[252px] rounded-[15px] bg-[#ffffff] p-6 sm:p-8 shadow-md">
                <div className="coreIcon w-12 h-12 bg-[#2e7d3220] rounded-[13px] flex justify-center items-center">
                  <img src="/coreIcon7.png" alt="Collaboration Icon" />
                </div>
                <h2 className='mt-6 sm:mt-8 mb-3 sm:mb-4 font-bold font-primary text-lg sm:text-xl text-[#09231E]'>Collaboration</h2>
                <p className='font-normal font-primary text-base text-[#4A5565]'>Working together with clients and partners for success.</p>
              </div>

              {/* Card 8: Integrity */}
              <div className="coreSingelCard_Eight w-full min-h-[252px] rounded-[15px] bg-[#ffffff] p-6 sm:p-8 shadow-md">
                <div className="coreIcon w-12 h-12 bg-[#2e7d3220] rounded-[13px] flex justify-center items-center">
                  <img src="/coreIcon8.png" alt="Integrity Icon" />
                </div>
                <h2 className='mt-6 sm:mt-8 mb-3 sm:mb-4 font-bold font-primary text-lg sm:text-xl text-[#09231E]'>Integrity</h2>
                <p className='font-normal font-primary text-base text-[#4A5565]'>Operating with honesty and transparency in every project.</p>
              </div>
            </div>

          </div>
        </div>
             
        {/* Our Story Section */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="storyPart mt-12 mb-12 sm:mt-20 sm:mb-20 lg:mt-[120px] lg:mb-[120px] 
                        flex flex-col lg:flex-row justify-between items-center lg:space-x-12 space-y-8 lg:space-y-0">
            
            {/* Story Text */}
            <div className="storyText w-full lg:w-1/2">
              <h2 className='font-bold font-primary text-3xl sm:text-4xl lg:text-5xl text-[#09231E] mb-4 sm:mb-6'>Our Story</h2>
              <p className='w-full mb-4 sm:mb-6 font-normal font-primary text-base sm:text-lg text-[#4A5565]'>Founded in 2010, BuildTech emerged from a simple vision: to transform the construction industry through sustainable practices and innovative solutions.
                What started as a small team of passionate engineers has grown into one of the region's most trusted construction firms.</p>
              <p className='w-full font-normal font-primary text-base sm:text-lg text-[#4A5565]'>Over the years, we've completed more than 120 projects ranging from residential complexes to large-scale industrial facilities.
                Each project has reinforced our commitment to quality, safety, and environmental responsibility.</p>
            </div>

            {/* Story Image */}
            <div className="storyImage w-full lg:w-1/2">
              <img src="/Rectangle 7.png" alt="Our Story Image" className='rounded-[15px] w-full h-auto object-cover shadow-xl' />
            </div>
          </div>
        </div>
             
      </section>
    </>
  )
}

export default About