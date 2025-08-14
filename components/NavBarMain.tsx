import Link from 'next/link'
import React from 'react'

export default function NavBarMain() {
  return (
    <nav>
        <div className='flex justify-center gap-4 bg-blue-400 py-5'>
            <Link className='hover:text-bold' href='/'> HOME</Link>
            <Link className='hover:text-bold' href='/about'>ABOUT</Link>
            <Link className='hover:text-bold' href='/contact'>CONTACT</Link>
            <Link className='hover:text-bold' href='/faculty/artsandsci'>ArtsANDSci</Link>
        </div>
    </nav>
  )
}
