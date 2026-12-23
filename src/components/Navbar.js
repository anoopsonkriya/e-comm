import { ModeToggle } from '@/components/toggleTheme'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between px-8 py-4 items-center'>
      <h1 className='text-xl font-bold'>E-comm</h1>
      <div className='flex gap-4 font-semibold'>
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
      </div>
      <div>
        <ModeToggle />
      </div>
    </div>
  )
}

export default Navbar
