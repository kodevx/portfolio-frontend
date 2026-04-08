import React from 'react';

import useBlogsListing from './hooks/useBlogsListing';
import LoadingPage from '../../components/common/LoadingPage';
import BlogTimeline from './components/BlogTimeline';
import Shimmer from './shimmers';

const BlogsListing = () => {

    const { 
        blogs,
        // isError,
        isLoading,
        categories,
        activeCategoryId,
        handleCategoryId
    } = useBlogsListing();

    if(isLoading) {
        return (
            <Shimmer/>
        )
    }

    return (
        <React.Fragment>
            <BlogTimeline
                blogs={blogs}
                categories={categories}
                activeCategoryId={activeCategoryId}
                handleCategoryId={handleCategoryId}
            />
        </React.Fragment>
    )
}

export default BlogsListing;
