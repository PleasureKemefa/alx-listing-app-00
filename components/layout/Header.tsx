import React from 'react'
import LOGOIMAGE from "@/public/assets/logo.png"
import Image from 'next/image'


const Header:React.FC = () => {
  return (
      <header className='w-full border-b bg-white'>
          <div className='max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4'>
              <div className='flex items-center justify-between'>
                  <Image src={LOGOIMAGE} alt='logo_image' width={40}></Image>
                  <div className='flex gap-4 '>
                  <button className='text-sm'>Sign In</button>
                  <button className='text-sm font-semibold'>Sign Up</button>
              </div>
              </div>
              
          </div>

          <input type="text" placeholder='Search Destination' className='border w-full rounded-md px-4 py-2 overflow-x-auto' />
          
          <nav className='flex gap-4 text-sm '>
              {["Rooms", "Mansion", "CountrySide", "Villa", "Apartments"].map(item => (
                  <span key={item} className='cursor-pointer whitespace-nowrap'>
                      {item}
                  </span>
              ))}
          </nav>
          
    </header>
  )
}

export default Header
