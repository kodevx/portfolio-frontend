import React from 'react';
import MailIcon from '../icons/sendMessage.png';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import type { Contact } from '../types/useContactTypes';


const ContactTimeline: React.FC<Contact> = (props) => {

    const { 
        // id,
        emailId
    } = props;

    useGSAP(() => {
        const contactTimeline = gsap.timeline({ scrollTrigger: '.contact-root'});

            contactTimeline
                .fromTo('.contact-title', {
                    yPercent: '0',
                    opacity: 0,
                    scrollTrigger: {
                        trigger: '.contact-root',
                        start: 'top 50%',
                        end: 'top bottom',
                        // markers: true
                    }
                }, {
                    yPercent: '50',
                    opacity: 1,
                    ease: 'sine',
                    duration: 0.5
                })
                .fromTo('.contact-description',{
                    yPercent: '0',
                    opacity: 0,
                    scrollTrigger: '.contact-root'
                }, {
                    yPercent: '50',
                    opacity: 1,
                    ease: 'sine',
                    duration: 0.5
                })
                .fromTo('.contact-icon',{
                    yPercent: '0',
                    opacity: 0,
                    scrollTrigger: '.contact-root'
                }, {
                    yPercent: '2',
                    opacity: 1,
                    ease: 'sine',
                    duration: 0.5
                })
                .fromTo('.contact-email-id',{
                    yPercent: '0',
                    opacity: 0,
                    scrollTrigger: {
                        trigger:'.contact-root',
                        start: 'top 50%',
                        end: 'bottom bottom'
                    }
                }, {
                    yPercent: '2',
                    opacity: 1,
                    ease: 'sine',
                    duration: 0.5
                })
    } ,[]);

    return (
        <div className={'contact-root mb-20 md:mb-0 font-gotham flex justify-center items-center flex-col h-full md:h-svh'}>
            <div className={'contact-title text-5xl sm:text-7xl tracking-widest flex flex-col md:flex-row md:justify-between items-center'}>
                <div className={'md:mr-4'}>CONTACT</div> 
                <div>Rohith</div>
            </div>
            <div className={'contact-description mt-30 text-xl font-louis tracking-wider text-center'}>Well, since you're here let's get in touch! ✌🏼</div>
            <img src={MailIcon} className={'contact-icon w-40 h-40 mt-20 mb'} alt={'mail-icon'} />
            <div className={'mt-10'}>
                <a 
                    href={`mailto:${emailId}`} 
                    className={'contact-email-id tracking-wider font-louis text-xl hover:transition delay-50 duration-300 ease-out hover:text-emerald-500'}
                >
                    {emailId}
                </a>
            </div>
        </div>
    )
}

export default ContactTimeline;
