import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/all';

import { PORTRAIT_IMAGE } from '../../constants/constants';

import HoverTextAnimate from '../../components/common/HoverTextAnimate';

const Home = () => {

    useGSAP(() => {
        const nameSplit = new SplitText('.name', { type: 'chars, words' })

        gsap.fromTo('.dpImage', {
            y: 20,
            opacity: 0,
        },{
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power1.inOut',
        });

        gsap.from(nameSplit.chars, {
            yPercent: '100',
            duration: 1,
            ease: 'expo.out',
            stagger: 0.06
        });

        gsap.fromTo('.specialize', {
            y: 20,
            opacity: 0,
            duration: 1.5,
            ease: 'power1.inOut',
            repeat: 1
        },{
            y: 0,
            opacity: 1,
            delay: 1,
        });

        gsap.fromTo('polygon', {
            duration: 2,
            rotation: 360,
            repeat: 1,
            yoyo: true
        },{
            rotation: 0
        })

    }, []);

    return (
        <div className={'flex flex-col justify-center items-center box-border h-screen'}>
            <section className={'font-gotham flex flex-col justify-center items-center'}>
                <div>
                    <img src={PORTRAIT_IMAGE} className={'dpImage h-70 w-70 rounded-full'} alt={'dp-image'} />    
                </div>
                <div className={'flex flex-col items-center mt-12'}>
                    <div className='flex flex-row text-4xl tracking-[7px] name'>
                        <h1 className={'name'}>ROHITH</h1>
                        <h1 className={'name ml-5'}>NAIR</h1>
                    </div>
                    <div className={'text-2xl mt-3 tracking-[7px] specialize items-center'}>
                        <HoverTextAnimate 
                            initialText={'FULL-STACK DEVELOPER'} 
                            hoverText={'CYBERSECURITY ANALYST'}
                        />
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home;
