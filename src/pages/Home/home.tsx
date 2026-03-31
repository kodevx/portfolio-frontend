import React from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/all';

import JobRoles from './components/jobRoles';

import dp_image from './icons/dp_image.jpeg';
import HoverTextAnimate from '../../components/common/HoverTextAnimate';

const JOB_ROLES = [
    { id: '1', designation: 'My Interest are mostly...' }, 
    { id: '2', designation: '🕸️ W E B - D E V E L O P M E N T 🛠️' }, 
    { id: '3', designation: '🧑🏻‍💻 C Y B E R  S E C U R I T Y  🫆' }
];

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
        <div className={'flex flex-col justify-center items-center h-screen box-border'}>
            <section className={'font-gotham flex flex-col justify-center items-center mt-36 mb-20'}>
                <div>
                    <img src={dp_image} className={'dpImage h-70 w-70 rounded-full'} alt={'dp-image'} />    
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
