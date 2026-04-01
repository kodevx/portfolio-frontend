import React from 'react';
import type { ProjectType } from '../types/personalProjectsType';

const Projects: React.FC<ProjectType> = (props) => {

    const {
        link,
        name,
        thumbnail,
        description,
        position
    } = props;

    return (
        <div className={'project-cards col-span-2 cursor-pointer'}>
            <div className={`flex ${position % 2 ? 'md:justify-center xl:justify-end': 'md:justify-center xl:justify-start'}`}>
                <div className={'flex flex-col p-10 shadow-2xl rounded-lg bg-white w-[550px]'}>
                    <div>
                        <a href={link} target={'__blank'}>
                            <img 
                                src={thumbnail} 
                                className={'h-[310px] w-[500px] rounded-lg'} 
                                alt={'project-image'} 
                            />
                        </a>
                    </div>
                    <div className={'mt-8'}>
                        <div className={'mb-2 font-ethereal text-3xl tracking-widest'}>{name.toUpperCase()}</div>
                        <div className={'mb-2 font-alan text-2 tracking-widest text-justify'}>{description}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Projects;
