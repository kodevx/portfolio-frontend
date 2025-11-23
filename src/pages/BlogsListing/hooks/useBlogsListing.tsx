import React, { useCallback } from 'react';

interface Blogs {
    id: number
    date: string 
    title: string
    category: string
    smallDescription: string
}

interface Category {
    id: number
    name: string
}

interface useBlogsListing {
    categories: Category[] | null
    blogs: Blogs[] | null
}

const blogs_data = [{ 
    id: 1,
    title: 'Title',
    category: 'Coding',
    date: 'June 12, 2025',
    smallDescription: 'Small Description',
},
{ 
    id: 3,
    title: 'Title',
    smallDescription: 'Small Description',
    category: 'Technology',
    date: 'June 13, 2025'
},
{ 
    id: 4,
    title: 'Title',
    smallDescription: 'Small Description',
    category: 'Coding',
    date: 'June 14, 2025'
},
{ 
    id: 5,
    title: 'Title',
    smallDescription: 'Small Description',
    category: 'Technology',
    date: 'June 15, 2025'
}];

const categories_data = [{
    id: 1,
    name: 'Coding'
},{
    id: 2,
    name: 'Technology'
}]

const useBlogsListing = () : useBlogsListing => {

    const [blogs , setBlogs] = React.useState<Blogs[] | null>(blogs_data);
    const [categories, setCategories] = React.useState<Category[] | null>(categories_data);

    const handleFetchBlogs = useCallback(
        async () => {
            console.log("handle fetch Blogs invoked!");
        },
        []
    )

    return {
        blogs,
        categories
    }
}

export default useBlogsListing;
