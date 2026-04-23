import Image from 'next/image';
import React from 'react';

const ImagePage = () => {
    return (
        <div className='flex flex-col gap-y-10 py-10'>
            <img src="https://cdn.pixabay.com/photo/2016/11/21/06/53/beautiful-natural-image-1844362_1280.jpg" alt="Image..." width={500} height={500}/>

            <Image src="https://cdn.pixabay.com/photo/2016/11/21/06/53/beautiful-natural-image-1844362_1280.jpg" alt="Image..." width={500} height={500}/>
        </div>
    );
};

export default ImagePage;