import React from 'react';
import type { Blogs } from '../types/blogsListing';

const FeaturedBlog: React.FC<Blogs> = (props) => {

    const { 
        date, 
        title,
        category,
        imageUrl,
        author,
        smallDescription
    } = props;

    return (
        <div>
            <div>
                <image href={imageUrl} className={'border-2 border-red-500'} />
            </div>
            <div>
                <div>{category}</div>
                <div>{title}</div>
                <div>{smallDescription}</div>
                <div>{author}</div>
                <div>{date}</div>
            </div>
        </div>
    )
}

export default FeaturedBlog;
