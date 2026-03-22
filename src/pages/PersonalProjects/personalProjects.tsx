import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Projects from './components/projects';
import { isDesktop } from '../../utils/screenUtils';

import project_image from './painting.jpg';

gsap.registerPlugin(ScrollTrigger);

const PersonalProjects = () => {
    
    useGSAP(() => {
        const svg = document.querySelector(".svg-icon");
        let path = svg?.querySelector("path");
    
        const pathLength = path?.getTotalLength();
        console.log("pathLength: ",pathLength);
    
        gsap.set(path, { strokeDasharray: pathLength });
    
        gsap.fromTo(path, {
            strokeDashoffset: pathLength
        },{
            strokeDashoffset: 0,
            duration: 5,
            ease: "none",
            scrollTrigger: {
                scrub: true,
                trigger: ".content",
                start: isDesktop ? "top 55%" : "top 20%",
                end: isDesktop ? "bottom bottom" :"bottom 87%",
                markers: true,
                invalidateOnRefresh: true
            }
        });

        gsap.fromTo('.project-cards', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    trigger: '.content',
                    start: "40% 30%",
                    end: "bottom bottom",
                    markers: true
                }
            },{
                yPercent: '2',
                duration: 0.8,
                opacity: 1,
                ease: 'power1.inOut'
            })

    }, []);

    const projectElements = 
        projects && 
        projects.map(project => (
            <Projects 
                key={project.id}
                {...project}
            />
        ));

    return (
        <div className={'relative'}>
            <div className={'content'}>
                <div className={'flex justify-center font-gotham xs:text-sm sm:text-md md:text-2xl xl:text-4xl'}>
                    <div className={'m-15 xl:m-25 '}>
                        <span className={'mb-24 tracking-wide'}>P E R S O N A L</span>
                        <br/>
                        <span className={'tracking-wide'}>P R O J E C T S</span>
                    </div>
                </div>
                <div className={'grid grid-cols-2 gap-20 lg:m-15 xl:m-20'}>
                    {projectElements}
                </div>
            </div>
            <div className={'hidden sm:block svg-container absolute sm:top-10 top-0 right-0 -z-100'}>
                <svg 
                    className={"svg-icon"} 
                    width={"1600"} 
                    height={"2500"}
                    viewBox={"0 0 4295 8680"}
                    fill={"none"} 
                    xmlns={"http://www.w3.org/2000/svg"}
                >
                    <path 
                        d={"M3635.87 200.049C1871.42 660.059 -44.0017 583.632 225.511 1723.73C495.024 2863.82 4091.96 2395 3988.31 3599.02C3884.65 4803.04 225.509 4323.57 380.998 5495.63C536.487 6667.68 3884.65 6081.66 4081.6 6987.34C4278.55 7893.02 2246.85 7424.2 1790.75 8479.05"} 
                        stroke={"#32D591"}
                        stroke-width={isDesktop ? "350" : "230"}
                        stroke-linecap={"round"}
                    />
                </svg>
            </div>
        </div>
    )
}

export default PersonalProjects;

const projects = [{
        id: 1,
        link: '',
        image_link: project_image,
        title: 'Occulto',
        short_description: 'A Caesar cipher project that encrypts/decrypts any text'
},{
        id: 2,
        link: '',
        image_link: project_image,
        title: 'Occulto',
        short_description: 'A Caesar cipher project that encrypts/decrypts any text'
},{
        id: 3,
        link: '',
        image_link: project_image,
        title: 'Occulto',
        short_description: 'A Caesar cipher project that encrypts/decrypts any text'
},{
        id: 4,
        link: '',
        image_link: project_image,
        title: 'Occulto',
        short_description: 'A Caesar cipher project that encrypts/decrypts any text'
}]

