import React from 'react';
import type { ImageType } from '../types/snaps';

const ImageBlock: React.FC<ImageType> = (props) => {

    const { 
        location,
        image_link
    } = props

    return (
        <div className={'flex flex-col min-w-fit min-h-fit items-center mb-14 md:mb-0'}>
            <img src={image_link} className={'h-150 w-100'} />
            <span className={'font-gotham text-xl mt-5'}>
                {location}
            </span>
        </div>
    )
}

export default ImageBlock;
