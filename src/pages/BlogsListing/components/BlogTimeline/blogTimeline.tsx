import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import type { BlogTimelineType } from '../../types/blogsListing';

import Categories from '../../../../components/common/Categories';
import FeaturedBlog from '../../components/featuredBlog';
import BlogsCard from '../../components/blogCard';

const BlogTimeline: React.FC<BlogTimelineType> = (props) => {

        const { 
            blogs,
            categories,
            activeCategoryId,
            handleCategoryId
        } = props;

        useGSAP(() => {
            const blogTimeline = gsap.timeline({ scrollTrigger: '.blog-root'});

            blogTimeline
                .fromTo('.blog-title',{
                    yPercent: '0',
                    opacity: 0,
                    scrollTrigger: {
                        trigger: '.blog-title',
                        start: 'top 50%',
                        end: 'top bottom',
                        markers: true
                    }
                }, {
                    yPercent: '50',
                    opacity: 1,
                    ease: 'sine',
                    duration: 0.7
                })
                .fromTo('.blog-categories',{
                    yPercent: '0',
                    opacity: 0,
                    scrollTrigger: '.blog-categories'
                }, {
                    yPercent: '50',
                    opacity: 1,
                    ease: 'sine',
                    duration: 0.7
                })
                .fromTo('.featured-blog',{
                    yPercent: '0',
                    opacity: 0,
                    scrollTrigger: '.featured-blog'
                }, {
                    yPercent: '2',
                    opacity: 1,
                    ease: 'sine',
                    duration: 0.6
                })
                .fromTo('.blog-grid',{
                    yPercent: '0',
                    opacity: 0,
                    scrollTrigger: {
                        trigger:'.blog-grid',
                        start: 'top 50%',
                        end: 'bottom bottom'
                    }
                }, {
                    yPercent: '2',
                    opacity: 1,
                    ease: 'sine',
                    duration: 0.6
                })
        }, []);

        return (
            <div className={'blog-root font-gotham'}>
                <div className={'blog-title font-bold text-7xl flex flex-row justify-center tracking-widest'}>
                    <span>
                        BLOGS
                    </span>
                </div>
                <div className={'blog-categories flex flex-row justify-center mt-15 mb-12'}>
                    {categories && (
                        <Categories 
                            categories={categories} 
                            activeCategoryId={activeCategoryId} 
                            handleCategoryId={handleCategoryId}
                        />
                    )}
                </div>
                <div>
                    <div className={'featured-blog my-20'}>
                        {blogs && blogs.length > 0 ? (
                            <FeaturedBlog data={blogs[0]} />
                        ) : null}
                    </div>
                    <div className={'blog-grid flex justify-center items-center'}>
                        <div className={'grid grid-cols-1 lg:grid-cols-3 gap-15 lg:gap-20'}>
                            {blogs && 
                            blogs.length > 0 && 
                            blogs.slice(1).map((blog) => (
                                <BlogsCard key={blog.id} {...blog} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )
}

export default BlogTimeline;