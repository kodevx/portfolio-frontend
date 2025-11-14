import { useMemo } from 'react';

import FeaturedBlog from '../../../customComponents/Card/featuredBlog';
import BlogsCard from '../../../customComponents/Card/blogCard';

import useBlogsListing from '../../../hooks/Blogs/useBlogsListing';

const BlogsListing = props => {

    const { 
        blogs,
        categories
    } = useBlogsListing();

    const blogPosts = useMemo(
        () => {
            return blogs && 
                   blogs.length > 0 && (
                     <BlogsCard {...blogs} />
                   )
        },
        [blogs]
    );

    return (
        <div>
            Blogs Page!
            {/* <Categories categories={blogCategories} /> */}
            {/* <FeaturedBlog /> */}
            {/* <div>{blogPosts}</div> */}
        </div>
    )
}

export default BlogsListing;
