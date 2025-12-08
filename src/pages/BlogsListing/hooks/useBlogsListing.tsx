import React, { useCallback } from 'react';
import type { 
    Blogs, 
    Category, 
    useBlogsListingType 
} from '../types/blogsListing';

import { hangleGetBlogsData } from '../api/blogListingApi';
import { useQuery } from '@tanstack/react-query';

const blogs_data = [{ 
    id: 1,
    title: 'What is Lorem Ipsum',
    smallDescription: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s',
    category: {
        id: 2,
        name: 'Coding',
        color: 'text-orange-500'
    },
    imageUrl: 'https://p0.piqsels.com/preview/572/875/699/abstract-expressionism-abstract-painting-art-artistic-thumbnail.jpg',
    date: 'June 12, 2025',
    author: 'Jeff',
},
{ 
    id: 2,
    title: 'What is Lorem Ipsum',
    smallDescription: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s',
    imageUrl: 'https://p0.piqsels.com/preview/572/875/699/abstract-expressionism-abstract-painting-art-artistic-thumbnail.jpg',
    category: {
        id: 3,
        name: 'Technology',
        color: 'text-sky-600'
    },
    author: 'Sam',
    date: 'June 13, 2025'
},
{ 
    id: 3,
    title: 'What is Lorem Ipsum',
    smallDescription: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s',
    imageUrl: 'https://p0.piqsels.com/preview/572/875/699/abstract-expressionism-abstract-painting-art-artistic-thumbnail.jpg',
    category: {
        id: 2,
        name: 'Coding',
        color: 'text-orange-500'
    },
    author: 'Johnny',
    date: 'June 14, 2025'
},
{ 
    id: 4,
    title: 'What is Lorem Ipsum',
    smallDescription: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s',
    imageUrl: 'https://p0.piqsels.com/preview/572/875/699/abstract-expressionism-abstract-painting-art-artistic-thumbnail.jpg',
    category: {
        id: 3,
        name: 'Technology',
        color: 'text-sky-600'
    },
    author: 'Rome',
    date: 'June 15, 2025'
},
{ 
    id: 4,
    title: 'What is Lorem Ipsum',
    smallDescription: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s',
    imageUrl: 'https://p0.piqsels.com/preview/572/875/699/abstract-expressionism-abstract-painting-art-artistic-thumbnail.jpg',
    category: {
        id: 3,
        name: 'Technology',
        color: 'text-sky-600'
    },
    author: 'Rome',
    date: 'June 15, 2025'
},
{ 
    id: 4,
    title: 'What is Lorem Ipsum',
    smallDescription: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s',
    imageUrl: 'https://p0.piqsels.com/preview/572/875/699/abstract-expressionism-abstract-painting-art-artistic-thumbnail.jpg',
    category: {
        id: 3,
        name: 'Technology',
        color: 'text-sky-600'
    },
    author: 'Rome',
    date: 'June 15, 2025'
}];

const categories_data = [{
    id: 1,
    name: 'All',
    color: 'text-orange-700'
},{
    id: 2,
    name: 'Coding',
    color: 'text-orange-500'
},{
    id: 3,
    name: 'Technology',
    color: 'text-sky-600'
}]

const useBlogsListing = (): useBlogsListingType => {

    const [blogs , setBlogs] = React.useState<Blogs[] | null>(null);
    const [categories, setCategories] = React.useState<Category[] | null>(categories_data);

    const { 
        data: blogsData, 
        isPending: isLoading, 
        error: blogsDataError, 
    } = useQuery({
        queryKey: ['blogsData'],
        queryFn: async ({ signal }) => {
            const data = await hangleGetBlogsData(signal);
            setBlogs(data);
        },
    });

    console.log("blogsData: ",blogs);

    return {
        blogs,
        categories
    }
}

export default useBlogsListing;
