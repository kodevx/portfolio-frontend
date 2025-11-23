import { useMemo } from 'react';

import Categories from '../../components/common/Categories';
// import FeaturedBlog from './components/featuredBlog';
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
