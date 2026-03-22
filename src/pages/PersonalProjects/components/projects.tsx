import React from 'react';

const Projects = (props) => {

    const {
        id,
        link,
        title,
        image_link,
        short_description
    } = props;

    return (
        <div className={'project-cards col-span-2'}>
            <div className={`flex ${id % 2 ? 'md:justify-center xl:justify-end': 'md:justify-center xl:justify-start'}`}>
                <div className={'flex flex-col p-10 shadow-2xl rounded-lg bg-white'}>
                    <div>
                        <a href={link}>
                            <img 
                                src={image_link} 
                                className={'h-[310px] w-[500px] rounded-lg'} 
                                alt={'project-image'} 
                            />
                        </a>
                    </div>
                    <div className={'mt-8'}>
                        <div className={'mb-2 font-ethereal text-3xl tracking-widest'}>{title.toUpperCase()}</div>
                        <div className={'mb-2 font-alan text-2 tracking-widest'}>{short_description}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Projects;
