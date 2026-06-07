import React from 'react';
import type { Blogs } from '../types/blogsListing';
import { getRefinedDateFormat } from '../../../utils/getRefinedDate';

const BlogCard: React.FC<Blogs> = (props) => {

    const { 
        id,
        date, 
        title,
        author,
        image_url,
        category,
        short_description
    } = props;

    const refinedDate = getRefinedDateFormat(date);

    return (
        <a href={`/blogs/${id}`} className={'flex justify-center'}>
            <div className={'flex flex-col cursor-pointer'}>
                <div className={'mb-5 lg:mb-0'}>
                    <img src={image_url} className={'h-auto w-full rounded-2xl'} alt={"blog-card-image"} />
                </div>
                <div className='m-4'>
                    <div className={`text-lg lg:text-md mb-5 tracking-widest ${category.color}`}>{category.name.toUpperCase()}</div>
                    <div className={'text-3xl tracking-wide lg:text-xl mt-7 lg:mt-0 font-alan font-[1000]'}>{title}</div>
                    <div className='text-md text-gray-400 ml-1 lg:ml-0 mt-3 lg:mt-2 text-justify font-alan'>{short_description}</div>
                    <div className='mt-7 lg:mt-5 text-md lg:text-sm font-alan'>{author}</div>
                    <div className='text-md lg:text-sm lg:mt-0.5 text-gray-400 font-alan'>{refinedDate}</div>
                </div>
            </div>
        </a>
    )
}

export default BlogCard;
