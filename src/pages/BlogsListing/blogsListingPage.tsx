import { useMemo } from 'react';

import Categories from '../../components/common/Categories';
import FeaturedBlog from './components/featuredBlog';
import BlogsCard from './components/blogCard';

import useBlogsListing from './hooks/useBlogsListing';

const BlogsListing = props => {

    const { 
        blogs,
        categories
    } = useBlogsListing();

    const blogPosts = useMemo(
        () => {
            return blogs && 
                   blogs.length > 0 && 
                   blogs.slice(1).map((blog) => (
                     <BlogsCard {...blog} />
                   ));
        },
        [blogs]
    );

    return (
        <div className='font-gotham'>
            <div className={'font-bold text-2xl flex flex-row justify-center border-2 border-red-100 tracking-normal'}>
                <span>
                    B L O G S
                </span>
            </div>
            <div className={'flex flex-row justify-center border-2 border-red-100 mt-15 mb-12'}>
                <Categories 
                    activeCategoryId={2} 
                    categories={categories} 
                />
            </div>
            <div className={'my-20'}>
                <FeaturedBlog data={blogs[0]} />
            </div>
            <div className='flex justify-center items-center border-2 border-pink-500'>
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-15 lg:gap-20'>
                    {blogPosts}
                </div>
            </div>
        </div>
    )
}

export default BlogsListing;
