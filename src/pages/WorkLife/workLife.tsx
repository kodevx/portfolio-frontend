import React from 'react';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/all';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import useWorkLife from './hooks/useWorkLife';

gsap.registerPlugin(ScrollTrigger);

const WorkLifePage = () => {

    const { data } = useWorkLife();

    useGSAP(() => {
        const titleSplit = new SplitText('.work-title', { type: 'chars, words' });
        const majorsTitleSplit = new SplitText('.majors-title', { type: 'chars, words' });

        const historyTimeline = gsap.timeline({
            scrollTrigger: '.history-root'
        })

        historyTimeline
            .fromTo(titleSplit.chars, {
                yPercent: '0',
                opacity: 0
            }, {
                yPercent: '50',
                duration: 0.7,
                opacity: 1,
                ease: 'power1.inOut'
            })
            .fromTo('.work-timline-path', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: 'history-root'
            }, {
                yPercent: '1',
                duration: 0.4,
                opacity: 1,
                ease: 'power1.inOut'
            })
            .fromTo('.company1-joined-date', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    trigger: '.marker1',
                    start: "top 30%",
                    end: () => `+=${document.querySelector(".work1-flow").offsetHeight}`
                }
            },{
                yPercent: '1',
                duration: 0.7,
                opacity: 1,
                ease: 'power1.inOut'
            })
            .to('.marker1', {
                scrollTrigger: {
                    trigger: '.marker1',
                    // markers: true,
                    pin: true,
                    start: "top 40%",
                    pinType: "transform",
                    end: () => `+=${document.querySelector(".company1").offsetHeight}`
                }
            })
            .fromTo('.work2-flow', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    // markers: true,
                    trigger: '.work2-flow',
                    start: "top 50%",
                    pinType: "transform",
                }
            },{
                yPercent: '1',
                duration: 1,
                opacity: 1,
                ease: 'power1.inOut',
            })
            .fromTo('.company2-joined-date', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    trigger: '.marker2',
                    start: "top 30%",
                    end: () => `+=${document.querySelector(".work2-flow").offsetHeight}`
                }
            },{
                yPercent: '1',
                duration: 0.7,
                opacity: 1,
                ease: 'power1.inOut'
            })
            .to('.marker2', {
                scrollTrigger: {
                    trigger: '.marker2',
                    // markers: true,
                    pin: true,
                    start: "top 40%",
                    pinType: "transform",
                    end: () => `+=${document.querySelector(".company2").offsetHeight}`
                }
            })
            .fromTo('.work3-flow', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    // markers: true,
                    trigger: '.work3-flow',
                    start: "top 30%",
                    pinType: "transform",
                }
            },{
                yPercent: '1',
                duration: 1,
                opacity: 1,
                ease: 'power1.inOut',
            })
            .fromTo('.company3-joined-date', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    trigger: '.work3-flow',
                    start: "top 20%",
                    end: () => `+=${document.querySelector(".work3-flow").offsetHeight}`
                }
            },{
                yPercent: '1',
                duration: 0.7,
                opacity: 1,
                ease: 'power1.inOut'
            })
            .to('.marker3', {
                scrollTrigger: {
                    trigger: '.marker3',
                    // markers: true,
                    pin: true,
                    pinType: "transform",
                    start: "top 50%",
                    end: () => `+=${document.querySelector(".company3").offsetHeight}`
                }
            })
            .fromTo(majorsTitleSplit.chars, {
                yPercent: '0',
                opacity: 0
            }, {
                yPercent: '50',
                duration: 0.4,
                opacity: 1,
                ease: 'power1.inOut'
            });
    },[]);

    return (
        <div className={'history-root flex flex-col justify-center items-center mb-20'}>
            <div className={'work-title font-gotham text-4xl tracking-wider my-25'}>
                {'WORK LIFE'}
            </div>
            <div className={'work-timline-path flex flex-col justify-center items-center'}>
                <div className={'work1-flow flex flex-row ml-65'}>
                    <div className={'flex flex-col justify-between items-end mr-5'}>
                        <div className={'company1-joined-date font-alan text-lg tracking-wider'}>February, 2025</div>
                        <div className={'company1-joined-date font-alan text-lg tracking-wider'}>June, 2020</div>
                    </div>
                    <div className={'flex flex-row relative company1'}>
                        <div className={'h-7 w-7 rounded-full marker1 border-5 border-white bg-linear-to-b from-amber-500 to-yellow-300'} />
                        <div className={'h-full w-1 bg-linear-to-b from-cyan-100 to-sky-400 absolute left-3 -z-50'} />
                    </div>
                    <div className={'flex flex-col'}>
                        <div className={'my-10 mx-10'}>
                            <div className={'mb-10'}>
                                <div className='mb-1 font-gotham text-2xl tracking-wider'>{'WEBANDCRAFTS'}</div>
                                <div className='font-alan text-lg tracking-wider'>{'Infopark, Thrissur, Kerala'}</div>
                            </div>
                            <div className={'work1 h-auto w-170 font-alan'}>
                                <div className={'tracking-wider'}>
                                    <div className={'mb-5'}>
                                        <div className="designation-title">Senior Software Developer</div>
                                        <ul className="designation-list-parent">
                                            <li className="designation-list-child">Delivered 7+ Progressive Web Apps for international clients (IKEA SFM Middle East, DTALE Modern, Oxygen Digital Store, Yalla Toys, Agappe etc.),improving customer engagement and sales</li>
                                            <li className="designation-list-child">Integrated Apple Pay, Google Pay, RazorPay, and Checkout.com, reducing checkout time by 30%</li>
                                            <li className="designation-list-child">Enhanced analytics with custom Google Analytics events for data-driven business insights</li>
                                        </ul>
                                    </div>
                                    <div className={'mb-5'}>
                                        <div className="designation-title">Associate Software Developer</div>
                                        <ul className="designation-list-parent">
                                            <li className="designation-list-child">Worked on multiple E-commerce based software projects and was actively involved over entire software developmental process from design to implementation and delivery</li>
                                            <li className="designation-list-child">Optimized React components to support 1,000+ concurrent users, cutting page load times by 25%</li>
                                        </ul>
                                    </div>
                                    <div className="designation-title">Junior Software Developer</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className={'work2-flow flex flex-row mt-40 mr-110'}>
                    <div className={'flex flex-col'}>
                        <div className={'my-10 mx-10'}>
                            <div className={'mb-10 flex flex-col items-end'}>
                                <div className='mb-1 font-gotham text-2xl tracking-wider'>{'GOODBITS'}</div>
                                <div className='font-alan text-lg tracking-wider'>{'Infopark, Kochi, Kerala'}</div>
                            </div>
                            <div className={'work1 h-auto w-200 font-alan'}>
                                <div className={'tracking-wider'}>
                                    <div>
                                        <div className={'mb-5 flex flex-col items-end'}>
                                            <div className="designation-title">Software Developer</div>
                                            <ul className="designation-list-parent-2">
                                                <li className="designation-list-child">Assisting Senior Software Engineer in implementing custom web pages, optimizing performance</li>
                                                <li className="designation-list-child">Developed new features for ongoing projects within deadlines</li>
                                                <li className="designation-list-child">Debugged and fixed system incompatibilities after new software rollouts</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={'company2 flex flex-row relative'}>
                        <div className={'h-7 w-7 rounded-full marker2 border-5 border-white bg-linear-to-b from-red-500 to-orange-200'} />
                        <div className={'h-full w-1 bg-linear-to-b from-emerald-200 to-cyan-400 absolute left-3 -z-50'} />
                    </div>
                    <div className={'flex flex-col justify-between ml-5 mr-5 w-max'}>
                        <div className={'company1-joined-date font-alan text-lg tracking-wider'}>March, 2020</div>
                        <div className={'company1-joined-date font-alan text-lg tracking-wider'}>January, 2020</div>
                    </div>
                </div>
                
                <div className={'work3-flow flex flex-row mt-40 ml-40'}>
                    <div className={'flex flex-col justify-between items-end mr-5'}>
                        <div className={'company3-joined-date font-alan text-lg tracking-wider'}>November, 2019</div>
                        <div className={'compny3-joined-date font-alan text-lg tracking-wider'}>October, 2019</div>
                    </div>
                    <div className={'flex flex-row relative company3'}>
                        <div className={'h-7 w-7 rounded-full marker3 border-5 border-white bg-linear-to-b from-sky-500 to-cyan-200'} />
                        <div className={'h-full w-1 bg-linear-to-b from-pink-500 to-rose-200 absolute left-3 -z-50'} />
                    </div>
                    <div className={'flex flex-col'}>
                        <div className={'my-15 mx-10'}>
                            <div className={'mb-10'}>
                                <div className='mb-1 font-gotham text-2xl tracking-wider'>{'APPSINTEGRA'}</div>
                                <div className='font-alan text-lg tracking-wider'>{'Dubai, UAE'}</div>
                            </div>
                            <div className={'work1 h-auto w-150 font-alan'}>
                                <div className={'designation-title'}>Software Engineer Intern</div>
                                <ul className={'designation-list-parent'}>
                                    <li className="designation-list-child">
                                        Develop and integrate new UI components and features for the web application
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={'work-title font-alan text-xl tracking-wider my-40'}>
                    {'Graduated with majors in Computer Science & Engineering'}
                </div>
            </div>
        </div>
    )
}

export default WorkLifePage;
