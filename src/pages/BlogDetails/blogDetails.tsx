import React from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import type { BlogDetailsType } from './types/blogDetails';

import Shimmer from './shimmers';

import useBlogsDetails from './hooks/useBlogDetails';
import BlogsDetailsTimeline from './components/BlogDetailsTimeline/blogDetailsTimeline';

const BlogDetails: React.FC<BlogDetailsType> = ({ id }) => {

    const { 
        blogData,
        isBlogDetailsLoading 
    } = useBlogsDetails({ 
        blogId: id 
    });

    if(isBlogDetailsLoading || !blogData) {
        return <Shimmer />;
    }

    return (
        <React.Fragment>
            <BlogsDetailsTimeline blogData={blogData} />
        </React.Fragment>
    )
}

export default BlogDetails;
