import React from 'react'
import logo from '../../assets/logoPlant.png'
import { HiShoppingBag } from "react-icons/hi";
import { IoSearch } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";

function Navbar() {
    return (
        <div>
            <header className="fixed top-0 left-0 w-full z-50">
  <nav className="px-20 py-5 mr-4 flex justify-between items-center 
  bg-[#0f2a1d]/70 backdrop-blur-md text-white">
                    <div className="flex items-center gap-2">
                        <img
                            src={logo}
                            alt="logo"
                            className="w-10 h-10"
                        />

                        <h1 className="text-white text-xl font-semibold">
                            FloraVision.
                        </h1>
                    </div>
                    {/* Desktop Menu */}
                    <ul className='md:flex item-center gap-x-15 hidden'>
                        <li>
                            <a href='#' className='font-semibold tracking-wider text-white'>Home</a>
                        </li>
                        <select className='text-white'>
                            <option>wants type</option>
                        </select>
                        <li>
                            <a href='/process' className='font-semibold tracking-wider text-white hover:text-green-500'>More</a>
                        </li>
                        <li>
                            <a href='#' className='font-semibold tracking-wider text-white hover:text-green-500'>Contact</a>
                        </li>
                    </ul>

                    {/* Nav Action */}
                    <div className='flex items-center gap-x-8'>
                            <IoSearch className="text-white w-6 h-6"/>
                       
                        <a href='/cart' className='text-white text-2xl'>
                            <HiShoppingBag />
                        </a>

                        <a href='#' className='text-white text-2xl'>
                            <GiHamburgerMenu />
                        </a>
                    </div>
                </nav>
            </header>
        </div>
    )
}

export default Navbar
