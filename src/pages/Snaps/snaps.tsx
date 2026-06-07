import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isDesktop } from '../../utils/screenUtils';

gsap.registerPlugin(ScrollTrigger);

import useSnaps from './hooks/useSnaps';
import ImageBlock from './components/imageBlock';

import IG_ICON from './icons/ig.png';

const IMAGE_MIN_WIDTH = 400;
const IMAGES_LENGTH = 15;

const Snaps = () => {

    useGSAP(
        () => {
            gsap.to('.snap-images', {
                x: isDesktop ? - (IMAGES_LENGTH * IMAGE_MIN_WIDTH) : 0,
                duration: 0.2,
                ease: 'power1.inOut',
                scrollTrigger: {
                    trigger: isDesktop ? '.snap-images' : null,
                    start: "top 15%",
                    end: () => `+=${IMAGES_LENGTH * IMAGE_MIN_WIDTH}`,
                    scrub: true,
                    pin: true,
                    markers: false
                }
            });
        },
        []
    );

    const { 
        // isLoading,
        imageData 
    } = useSnaps();

    console.log("ImageData: ",imageData);

    const imageListElements = 
        imageData && 
        imageData.length > 0 && 
        imageData.map(imageDetails => 
            <ImageBlock
                key={imageDetails.id}
                {...imageDetails}
            />
        );

    return (
        <div className={'image-slider overflow-x-hidden h-full w-full box-border no-scrollbar'}>
            <div>
                <div className={'font-ethereal m-20 tracking-wider text-7xl md:text-9xl title'}>
                    <span>Snaps</span>
                </div>
                <div className={"snap-images no-scrollbar sm:grid sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 sm:gap-20 lg:gap-15 xl:gap-10 xl:flex xl:flex-row w-full mb-10"}>
                    {imageListElements}
                </div>
                <div className={'mt-40 mb-20 flex flex-col justify-center items-center'}>
                    <div className={'font-alan m-20 text-sm md:text-2xl text-center'}>
                        {`Beautiful memories were made and more to go ...`}
                    </div>
                    <div className={'flex flex-row justify-center items-center'}>
                        <img src={IG_ICON} className={'h-7 w-7 mr-3'} />
                        <div className={'font-alan text-3xl'}>{'still.focus'}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Snaps;
