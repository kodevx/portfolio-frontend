import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import type { Blogs } from '../../BlogsListing/types/blogsListing';
import type { useBlogDetailsType } from '../types/blogDetails';

import { fetchBlogDetails } from '../restApii/blogDetailsRestApi';

const useBlogDetails = (props: useBlogDetailsType) => {

    const { blogId } = props;
    const [blogData, setBlogData] = useState<Blogs | null>(null);

    const { 
        data: blogDetailsData,
        isLoading: isBlogDetailsLoading,
        error: blogDetailsError
    } = useQuery({
        queryKey: ['blog-details', blogId],
        queryFn: () => fetchBlogDetails(blogId),
        enabled: true
    })

    useEffect( 
        () => setBlogData(blogDetailsData), 
        [blogDetailsData]
    );

    console.log("blogDetailsData: ",blogDetailsData);

    return {
        blogData,
        blogDetailsError,
        isBlogDetailsLoading
    }
}

export default useBlogDetails;
