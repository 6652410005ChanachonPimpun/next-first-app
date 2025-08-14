import NavBarFact from '@/components/NavBarFact';
import React from 'react'

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
        <NavBarFact/>
        <h1 className='text-2xl text-center text-red-700'>
            FACULTY
        </h1>
        {children}
    </div>
  )
}
