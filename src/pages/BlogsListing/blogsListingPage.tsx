import { useMemo } from 'react';

import Categories from '../../../components/Categories';
import FeaturedBlog from '../../../components/Card/featuredBlog';
import BlogsCard from '../../../components/Card/blogCard';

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
            <Categories categories={categories} />
            {/* <FeaturedBlog /> */}
            <div>{blogPosts}</div>
        </div>
    )
}

export default BlogsListing;
