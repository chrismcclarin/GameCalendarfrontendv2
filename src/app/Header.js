'use client'
import Link from 'next/link'
import { useUser } from '@auth0/nextjs-auth0/client';

function Header(){
    const { user, error, isLoading } = useUser();

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>{error.message}</div>;

    if (user) {
        return (
            <div className="w-full h-20 bg-emerald-800 sticky top-0">
                <div className="container mx-auto px-4 h-full">
                    <div className="flex justify-between items-center h-full">
                        <h1 className='text-2xl'>Periodic Tabletop!</h1>
                        <ul className='hidden md:flex gap-x-6 text-white'>
                            <li><a href="/api/auth/logout">Logout</a></li>
                            <li><Link href="/userProfile/">Profile</Link></li>
                            <li><Link href="/">Home</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
        )
    }
    return (
        <div className="w-full h-20 bg-emerald-800 sticky top-0">
            <div className="container mx-auto px-4 h-full">
                <div className="flex justify-between items-center h-full">
                    <h1 className='text-2xl'>Periodic Tabletop!</h1>
                    <ul className='hidden md:flex gap-x-6 text-white'>
                        <li><a href="/api/auth/login">Login</a></li>
                        <li><Link href="/userProfile/">Profile</Link></li>
                        <li><Link href="/">Home</Link></li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Header;