import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div className='flex flex-col items-center justify-center h-screen text-center'>
            <h2>Not Found</h2>
            <p>Could not find requested resource</p>
            <Link href="/" className='text-blue-500 hover:text-blue-700'>
                Return Home
            </Link>
        </div>
    );
};

export default NotFound;