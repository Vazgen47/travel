import React from 'react'
import Link from 'next/link'
export default function Logo({ logo }) {
    return (
        <Link
            href={'/'}
            className='logo'>
            {logo.title}
        </Link>
    )
}
