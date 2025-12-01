import React from 'react';
import type { BlogDetailsType } from './types/blogDetails';

import useBlogsDetails from './hooks/useBlogDetails';

const BlogDetails: React.FC<BlogDetailsType> = ({ id }) => {

    const { 
        data 
    } = useBlogsDetails({ 
        blogId: id 
    });

    return (
        <div className='font-gotham'>
            <div className={'flex flex-col items-center justify-center'}>
                <div className='mx-60 flex flex-col items-center justify-center mb-20'>
                    <div className='text-7xl tracking-normal'>{data.title}</div>
                    <div className={'text-lg mt-15'}>{data.short_description}</div>
                </div>
                <img src={data.image_url} className='w-10/12 h-96' />
            </div>
            <div className='flex flex-col mx-60 mt-15'>
                <div className='mb-5 font-'>
                    <span className={'mr-2'}>{data.author}</span>
                </div>
                <div className={'font-light text-justify [&_p]:mb-10'}>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                    <p>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.</p>
                    <p>The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.</p>
                </div>
            </div>
        </div>
    )
}

export default BlogDetails;
