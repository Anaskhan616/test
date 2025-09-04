import React from 'react'
import logo from "./assets/logo.png"
import logo1 from "./assets/first.jpg"

import "./Aap.css"
export default function Landingpage() {
    return (
        <section className='px-20 py-48 bg-[#0F0F0F] text-white'>

            {/* Heading Section */}
            <div className='flex item-center justify-center text-center'>
                <div >
                    <h1 className='text-7xl font-bold hp4'>
                        Innovating <br /> Technology for the <br /> Future
                    </h1>
                    <p className='mt-4'>
                        We provide modern solution in software,design & digital transformation
                    </p>
                    <button className=' btn mt-4 rounded-4xl bg-amber-700 p-5 w-72'>
                        EXPLORE WORKS
                    </button>
                </div>

            </div>

            {/* ========================Second portion================================ */}

            <div className='grid grid-cols-2'>
                {/* ----------------Column 1------------------ */}
                <div>
                    <h1 className='text-6xl mt-25 hp'>
                        Closer look at <br /> DenomTech
                    </h1>
                    <p className='text-1xl mt-7 p1'>
                        DenomTech is dedicated to delivering high-quality technology <br /> services that empower businesses to grow. From product design to <br /> development, we help companies achieve digital transformation.
                    </p>
                    <button className='rounded-4xl bg-orange-500 mt-9 p-5 w-90 btn '>
                        Discover More About Me
                    </button>
                </div>
                {/* -----------------Column 2-------------------- */}
                <div className='l1'>
                    <div >
                        <img src={logo} alt=""/>
                    </div>
                </div>
            </div>

            {/* ===============================Section 3==================== */}
            <div className='text-center'>
                <h1 className='text-6xl mt-25 hp2'>
                    My Projects Highlight
                </h1>

                <button className='rounded-4xl bg-orange-500 mt-9 p-5 w-72  btn'>
                    Explore More
                </button>
            </div>

            {/* ==============Section 4=============================== */}

            <div className='grid grid-cols-2 gap-4 mt-20'>

                {/* ------column 1---------------- */}

                <div>

                    <div>
                        <img src={logo1} alt="" />
                    </div>
                    <div>
                        <h1>my  name ios parmod</h1>
                        <p>Lorem ipsum dolor sit amet.</p>

                    </div>
                </div>


                {/* ------column 2---------------- */}
                <div>

                    <div>
                        <img src={logo1} alt="" />
                    </div>
                    <div>
                        <h1>my  name ios parmod</h1>
                        <p>Lorem ipsum dolor sit amet.</p>

                    </div>

                </div>

                {/* ==========================Row 2============================ */}
                <div>

                    <div>
                        <img src={logo1} alt="" />
                    </div>
                    <div>
                        <h1 className='text-[#929292]'>my  name ios parmod</h1>
                        <p>Lorem ipsum dolor sit amet.</p>

                    </div>
                </div>


                {/* ------column 2---------------- */}
                <div>

                    <div>
                        <img src={logo1} alt="" />
                    </div>
                    <div>
                        <h1>my  name ios parmod</h1>
                        <p>Lorem ipsum dolor sit amet.</p>

                    </div>

                </div>
            </div>
            {/* ===========================Section 4=================== */}

            <div className='grid grid-cols-12'>

                <div className='col-span-9 mt-48'>

                    <h1 className='text-7xl hp3'>
                        Vision..
                    </h1>
                    <p className='mt-5 p3'>
                        At DenomTech, our vision is to empower businesses and individuals through innovative technology solutions that shape a smarter future. We are committed to delivering high-quality software, cloud, and AI-driven services that drive growth, efficiency, and digital transformation. Guided by creativity, reliability, and customer-centric values, our mission is to simplify technology and make it accessible, impactful, and scalable for everyone.

                    </p>

                </div>
                {/* ===========Quation Mark Section================== */}
                <div className='col-span-3 mt-20 t'>
<img src={logo} alt="" />
                </div>

            </div>



        </section>
    )
}
