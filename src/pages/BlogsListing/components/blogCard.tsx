import React from 'react';
import type { Blogs } from '../types/blogsListing';

const BlogCard: React.FC<Blogs> = (props) => {

    const { 
        date, 
        title,
        category,
        imageUrl,
        author,
        smallDescription
    } = props;

    return (
        <div className='flex justify-center'>
            <div className='flex flex-col cursor-pointer'>
                <div>
                    <img src={imageUrl} className={'border-2 border-red-500 h-auto w-full rounded-2xl'} />
                </div>
                <div className='m-4'>
                    <div className={`text-md mb-5 ${category.color}`}>{category.name}</div>
                    <div className='text-xl'>{title}</div>
                    <div className='text-md text-gray-400 mt-1 text-justify'>{smallDescription}</div>
                    <div className='mt-2 text-sm'>{author}</div>
                    <div className='text-sm'>{date}</div>
                </div>
            </div>
        </div>
    )
}

export default BlogCard;
