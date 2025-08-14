import React from 'react'
import Link from 'next/link'

export default function NavBarFact() {
  return (
    <nav>
        <div className='flex justify-center gap-4 bg-green-400 py-5'>
            <Link className='hover:text-bold' href='/faculty/artsandsci'> ArtSci</Link>
            <Link className='hover:text-bold' href='/faculty/business'>Business</Link>
            <Link className='hover:text-bold' href='/faculty/engineer'>Engineer</Link>
            <Link className='hover:text-bold' href='/faculty/law'>Law</Link>
        </div>
    </nav>
  )
}
