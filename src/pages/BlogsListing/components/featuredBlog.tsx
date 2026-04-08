import React from 'react';
import type { FeaturedBlogType } from '../types/blogsListing';
import { getRefinedDateFormat } from '../../../utils/getRefinedDate';

const FeaturedBlog: React.FC<FeaturedBlogType> = ({ data }) => {

    const {
        id,
        date,
        title,
        author,
        image_url,
        category,
        short_description
    } = data;

    const refinedDate = getRefinedDateFormat(date);

    return (
        <a href={`/blogs/${id}`} className={'grid grid-col-1 lg:grid-cols-2 gap-10 cursor-pointer'}>
            <div>
                <img src={image_url} className={'h-96 w-full rounded-2xl'} alt={"featured-blog-image"}/>
            </div>
            <div className={'flex flex-col lg:mt-5 mx-4 lg:mx-0'}>
                <div className={`${category.color} text-lg tracking-widest`}>{category.name.toUpperCase()}</div>
                <div className={'my-7'}>
                    <div className={'font-alan font-extrabold text-3xl lg:text-5xl tracking-wide'}>{title}</div>
                    <div className={'font-alan text-lg lg:text-lg text-gray-400 tracking-wide mt-3 mx-1.5 lg:mt-5 lg:ml-2 lg:mr-24 text-justify'}>
                        {short_description}
                    </div>
                </div>
                <div className={'font-alan ml-1.5 mt-3 lg:mt-5 lg:ml-2'}>
                    <div className='font-extrabold'>{author}</div>
                    <div className='text-gray-400'>
                        {refinedDate}
                    </div>
                </div>
            </div>
        </a>
    )
}

export default FeaturedBlog;
