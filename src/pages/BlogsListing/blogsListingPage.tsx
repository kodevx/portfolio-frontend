import { useMemo } from 'react';

import Categories from '../../components/common/Categories';
import FeaturedBlog from './components/featuredBlog';
import BlogsCard from './components/blogCard';
import Shimmer from './shimmers';

import useBlogsListing from './hooks/useBlogsListing';

const BlogsListing = props => {

    const { 
        blogs,
        isError,
        isLoading,
        categories,
        activeCategoryId,
        handleCategoryId
    } = useBlogsListing();

    if(!isLoading) {
        return (
            <Shimmer />
        );
    } else if(isError) {
        return 'error ...';
    }


    const blogPosts = useMemo(
        () => {
            return blogs && 
                   blogs.length > 0 && 
                   blogs.slice(1).map((blog) => (
                     <BlogsCard key={blog.id} {...blog} />
                   ));
        },
        [blogs]
    );

    return (
        <div className='font-gotham'>
            <div className={'font-bold text-7xl flex flex-row justify-center tracking-widest'}>
                <span>
                    BLOGS
                </span>
            </div>
            <div className={'flex flex-row justify-center mt-15 mb-12'}>
                {categories && (
                    <Categories 
                        categories={categories} 
                        activeCategoryId={activeCategoryId} 
                        handleCategoryId={handleCategoryId}
                    />
                )}
            </div>
            {blogs && blogs.length > 0 ? (
                <>
                    <div className={'my-20'}>
                        <FeaturedBlog data={blogs[0]} />
                    </div>
                    <div className='flex justify-center items-center'>
                        <div className='grid grid-cols-1 lg:grid-cols-3 gap-15 lg:gap-20'>
                            {blogPosts}
                        </div>
                    </div>
                </>
            ) : 'shimmer...'}
        </div>
    )
}

export default BlogsListing;
