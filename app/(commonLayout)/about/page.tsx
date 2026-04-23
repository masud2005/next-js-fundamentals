import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = ({
    title: 'About Page',
    description: 'This is about page'
})

const AboutPage = () => {
    return (
        <div>
            About Page
        </div>
    );
};

export default AboutPage;