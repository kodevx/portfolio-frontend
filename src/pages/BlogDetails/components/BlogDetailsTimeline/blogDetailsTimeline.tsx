import React from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import type { BlogDetailsTimelineType } from '../../types/blogDetails';

const BlogsDetailsTimeline: React.FC<BlogDetailsTimelineType> = (props) => {

    const { 
        blogData 
    } = props;

    useGSAP(() => {
        const blogDetailsTimeline = gsap.timeline({ scrollTrigger: '.blog-details-root'});

        blogDetailsTimeline
            .fromTo('.blog-details-title', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    trigger: '.blog-details-root',
                    start: 'top 50%',
                    end: 'top bottom',
                    markers: true
                }
            }, {
                yPercent: '5',
                opacity: 1,
                ease: 'sine',
                duration: 0.7
            })
            .fromTo('.title', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    trigger: '.blog-details-root',
                    start: 'top 50%',
                    end: 'top bottom',
                    markers: true
                }
            }, {
                yPercent: '5',
                opacity: 1,
                ease: 'sine',
                duration: 0.6
            })    
            .fromTo('.description', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    trigger: '.blog-details-root',
                    start: 'top 50%',
                    end: 'top bottom',
                    markers: true
                }
            }, {
                yPercent: '5',
                opacity: 1,
                ease: 'sine',
                duration: 0.6
            })         
            .fromTo('.blog-image', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    trigger: '.blog-details-root',
                    start: 'top 50%',
                    end: 'top bottom',
                    markers: true
                }
            }, {
                yPercent: '5',
                opacity: 1,
                ease: 'sine',
                duration: 0.6
            }).            
            fromTo('.blog-author', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    trigger: '.blog-details-content',
                    start: 'top 50%',
                    end: 'top bottom',
                    markers: true
                }
            }, {
                yPercent: '5',
                opacity: 1,
                ease: 'sine',
                duration: 0.6
            })
            .fromTo('.blog-details-content',{
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    trigger: '.blog-details-content',
                    start: 'top 50%',
                    end: 'top bottom',
                    markers: true
                }
            }, {
                yPercent: '5',
                opacity: 1,
                ease: 'sine',
                duration: 0.6
            })
    }, []);

    return (
        <div className={'blog-details-root'}>
            <div className={'blog-details-head flex flex-col items-center justify-center'}>
                <div className={'title-section mx-5 sm:mx-10 lg:mx-30 xl:mx-60 flex flex-col items-center justify-center mb-20'}>
                    <div className={'title text-5xl md:text-6xl lg:text-7xl tracking-normal font-alan font-extrabold'}>{blogData.title}</div>
                    <div className={'description text-2xl mt-15 font-louis'}>{blogData.short_description}</div>
                </div>
                <img src={blogData.image_url} className={'blog-image w-10/12 h-96'} />
            </div>
            <div className={'blog-details-content font-louis text-xl flex flex-col mx-5 sm:mx-10 lg:mx-30 xl:mx-60 mt-15'}>
                <div className={'blog-author mb-5'}>
                    <span className={'blog-author mr-2'}>By {blogData.author}</span>
                </div>
                <div className={'font-louis text-xl text-justify [&_p]:mb-10'} dangerouslySetInnerHTML={{ __html: blogData.html_content ?? "" }} />
            </div>
        </div>
    )
}

export default BlogsDetailsTimeline;
