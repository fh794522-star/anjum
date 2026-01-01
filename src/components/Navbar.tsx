import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div>
        <Link href="/" className="mr-4 text-purple-600 font-semibold hover:text-purple-800">Home</Link>
        <Link href="/about" className="mr-4 text-purple-600 font-semibold hover:text-purple-800">About</Link>
        <Link href="/context" className="mr-4 text-purple-600 font-semibold hover:text-purple-800">Context</Link>
    </div>
  )
}

export default Navbar