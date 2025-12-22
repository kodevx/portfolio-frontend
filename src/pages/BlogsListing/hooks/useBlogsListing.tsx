import React, { useCallback, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

import type { 
    Blogs, 
    Category, 
    useBlogsListingType 
} from '../types/blogsListing';

import { 
    fetchBlogs, 
    fetchBlogCategories 
} from '../restapi/blogListingRestApi';

const INITIAL_CATEGORIES_DATA = [{
    id: 0,
    name: 'All',
    color: 'text-teal-500'
}]

const useBlogsListing = (): useBlogsListingType => {

    const [blogs , setBlogs] = React.useState<Blogs[] | null>(null);

    const [activeCategoryId , setActiveCategoryId] = React.useState<number>(0);
    const [categories, setCategories] = React.useState<Category[] | null>(INITIAL_CATEGORIES_DATA);

    const { 
        data: blogsData,
        isPending: isBlogDataLoading, 
        error: blogsDataError
    } = useQuery({
        queryKey: ['blogsData', activeCategoryId],
        queryFn: () => fetchBlogs(activeCategoryId),
        enabled: true 
    });

    const {  
        data: blogCategoriesData,
        isPending: isCategoriesLoading,
        error: categoriesError
    } = useQuery({
        queryKey: ['blogCategories'],
        queryFn: () => fetchBlogCategories()
    });

    useEffect(
        () => setBlogs(blogsData), 
        [blogsData]
    );

    useEffect(
        () => {
            if(blogCategoriesData && blogCategoriesData.length > 0) {
                setCategories(prevState => [...prevState, ...blogCategoriesData])
            }
        }, 
        [blogCategoriesData]
    );

    const handleCategoryId = useCallback(
        (id: number) => setActiveCategoryId(id),
        [setActiveCategoryId]
    );

    // console.log("blogsData: ",blogs);
    // console.log("blogsCategoriesData: ",categories);

    return {
        blogs,
        categories,
        activeCategoryId,
        isLoading: !!(isBlogDataLoading || isCategoriesLoading),
        isError: !!(blogsDataError || categoriesError),
        handleCategoryId
    }
}

export default useBlogsListing;
