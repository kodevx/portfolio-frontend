import React from 'react';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isDesktop } from '../../utils/screenUtils';

gsap.registerPlugin(ScrollTrigger);

const IMAGE_MIN_WIDTH = 280;

import PortraitImage from './portrait.jpeg';

const images = [{
    id: 1,
    image_link: PortraitImage
}, {
    id: 2,
    image_link: PortraitImage
}, {
    id: 3,
    image_link: PortraitImage
}, {
    id: 4,
    image_link: PortraitImage
}, {
    id: 5,
    image_link: PortraitImage
}, {
    id: 6,
    image_link: PortraitImage
}]

const Snaps = () => {

    useGSAP(
        () => {
            gsap.to('.snap-images', {
                x: isDesktop ? -(10 * IMAGE_MIN_WIDTH) : 0,
                duration: 0.2,
                ease: 'power1.inOut',
                scrollTrigger: {
                    trigger: isDesktop ? '.snap-images' : null,
                    start: "top 15%",
                    end: () => `+=${images.length * IMAGE_MIN_WIDTH}`,
                    scrub: true,
                    pin: true,
                    markers: true
                }
            });
        },
        []
    );

    return (
        <div className={'image-slider h-full w-full box-border'}>
            <div>
                <div className={'font-ethereal m-20 tracking-wider text-9xl title'}>
                    <span>Snaps</span>
                </div>
                <div className={"snap-images sm:grid sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 sm:gap-20 lg:gap-15 xl:gap-10 xl:flex xl:flex-row w-full mb-10 border-blue-500 border-2"}>
                    <div className={'flex flex-col min-w-90 items-center'}>
                        <img src={PortraitImage} className={'h-150 w-100'} />
                        <span className={'font-gotham text-xl mt-5'}>
                            Dubai
                        </span>
                    </div>
                    <div className={'flex flex-col min-w-90 items-center'}>
                        <img src={PortraitImage} className={'h-150 w-100'} />
                        <span className={'font-gotham text-xl mt-5'}>
                            Nepal
                        </span>
                    </div>                    
                    <div className={'flex flex-col min-w-90 items-center'}>
                        <img src={PortraitImage} className={'h-150 w-100'} />
                        <span className={'font-gotham text-xl mt-5 '}>
                            Nepal
                        </span>
                    </div>                    
                    <div className={'flex flex-col min-w-90 items-center'}>
                        <img src={PortraitImage} className={'h-150 w-100'} />
                        <span className={'font-gotham text-xl mt-5 '}>
                            Dubai
                        </span>
                    </div>                    
                    <div className={'flex flex-col min-w-90 items-center'}>
                        <img src={PortraitImage} className={'h-150 w-100'} />
                        <span className={'font-gotham text-xl mt-5 '}>
                            Abu Dhabi
                        </span>
                    </div>                    
                    <div className={'flex flex-col min-w-90 items-center'}>
                        <img src={PortraitImage} className={'h-150 w-100'} />
                        <span className={'font-gotham text-xl mt-5 '}>
                            Dubai
                        </span>
                    </div>
                    <div className={'flex flex-col min-w-90 items-center'}>
                        <img src={PortraitImage} className={'h-150 w-100'} />
                        <span className={'font-gotham text-xl mt-5 '}>
                            Dubai
                        </span>
                    </div>
                    <div className={'flex flex-col min-w-90 items-center'}>
                        <img src={PortraitImage} className={'h-150 w-100'} />
                        <span className={'font-gotham text-xl mt-5 '}>
                            Dubai
                        </span>
                    </div>
                    <div className={'flex flex-col min-w-90 items-center'}>
                        <img src={PortraitImage} className={'h-150 w-100'} />
                        <span className={'font-gotham text-xl mt-5 '}>
                            Dubai
                        </span>
                    </div>
                    <div className={'flex flex-col min-w-90 items-center'}>
                        <img src={PortraitImage} className={'h-150 w-100'} />
                        <span className={'font-gotham text-xl mt-5 '}>
                            Dubai
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Snaps;
