import React from 'react';
import type { BlogDetailsType } from './types/blogDetails';

import useBlogsDetails from './hooks/useBlogDetails';

const BlogDetails: React.FC<BlogDetailsType> = ({ id }) => {

    const { 
        data 
    } = useBlogsDetails({ 
        blogId: id 
    });

    return (
        <div>
            <div className={'flex flex-col items-center justify-center'}>
                <div className='mx-5 sm:mx-10 lg:mx-30 xl:mx-60 flex flex-col items-center justify-center mb-20'>
                    <div className='text-5xl md:text-6xl lg:text-7xl tracking-normal font-gotham'>{data.title}</div>
                    <div className={'text-2xl mt-15 font-louis'}>{data.short_description}</div>
                </div>
                <img src={data.image_url} className='w-10/12 h-96' />
            </div>
            <div className='font-louis text-xl flex flex-col mx-5 sm:mx-10 lg:mx-30 xl:mx-60 mt-15'>
                <div className='mb-5'>
                    <span className={'mr-2'}>By {data.author}</span>
                </div>
                <div className={'font-louis text-xl text-justify [&_p]:mb-10'} dangerouslySetInnerHTML={{ __html: data.html_content }} />
            </div>
        </div>
    )
}

export default BlogDetails;

