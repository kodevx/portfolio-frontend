import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isDesktop } from '../../utils/screenUtils';
import type { ProjectType } from './types/personalProjectsType';

import Projects from './components/projects';
import JobRoles from './components/jobRoles';

import usePersonalProjects from './hooks/usePersonalProjects';

gsap.registerPlugin(ScrollTrigger);

const JOB_ROLES = [
    { id: '1', designation: 'My Interest are mostly...' }, 
    { id: '2', designation: '🕸️ W E B - D E V E L O P M E N T 🛠️' }, 
    { id: '3', designation: '🧑🏻‍💻 C Y B E R  S E C U R I T Y  🫆' }
];

const PersonalProjects = () => {
    
    // GSAP SVG Line Path Animations
    useGSAP(() => {
        const svg = document.querySelector(".svg-icon") as HTMLElement;
        const path: SVGPathElement | null = svg?.querySelector("path");
    
        const pathLength = path?.getTotalLength();
    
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
                markers: false,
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
                    markers: false
                }
            },{
                yPercent: '2',
                duration: 0.8,
                opacity: 1,
                ease: 'power1.inOut'
            })

    }, []);

    const { 
        // isLoading,
        projectsList    
    } = usePersonalProjects();
    
    console.log("project List : ",projectsList);

    const projectElements = 
        projectsList && 
        projectsList.map((project: ProjectType, index: number) => (
            <Projects 
                key={project.id}
                {...project}
                position={index + 1}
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
                    {projectElements ? projectElements : null}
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
            <div className={'mt-40'}>
                <JobRoles roles={JOB_ROLES} />
            </div>  
        </div>
    )
}

export default PersonalProjects;

