import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/all';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WorkLifePage = () => {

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
                    start: "top 20%",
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
                <div className={'work1-flow flex flex-row ml-135'}>
                    <div className={'flex flex-col justify-between items-end mr-5'}>
                        <div className={'company1-joined-date font-alan text-lg tracking-wider'}>February, 2025</div>
                        <div className={'company1-joined-date font-alan text-lg tracking-wider'}>June, 2020</div>
                    </div>
                    <div className={'flex flex-row relative company1'}>
                        <div className={'h-7 w-7 rounded-full marker1 border-5 border-white bg-linear-to-b from-amber-500 to-yellow-300'} />
                        <div className={'h-full w-1 bg-linear-to-b from-cyan-100 to-sky-400 absolute left-3 -z-50'} />
                    </div>
                    <div className={'flex flex-col'}>
                        <div className={'my-15 mx-10'}>
                            <div className={'mb-10'}>
                                <div className='mb-1 font-gotham text-2xl tracking-wider'>{'WEBANDCRAFTS'}</div>
                                <div className='font-alan text-lg tracking-wider'>{'Infopark, Thrissur, Kerala'}</div>
                            </div>
                            <div className={'work1 h-auto w-150 font-alan'}>
                                <ul className={'tracking-wider'}>
                                    <li>
                                        <div className={'mb-5'}>
                                            <div className={'font-gotham text-xl mb-3 font-bold'}>Senior Software Developer</div>
                                            <ul className={'list-disc ml-6'}>
                                                <li className={'mb-1'}>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                                <li className={'mb-1'}>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                                <li className={'mb-1'}>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                            </ul>
                                        </div>
                                    </li>
                                    <li>
                                        <div className={'mb-5'}>
                                            <div className={'font-gotham text-xl mb-3 font-bold'}>Associate Software Developer</div>
                                            <ul className={'list-disc ml-6'}>
                                                <li className={'mb-1'}>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                                <li className={'mb-1'}>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                                <li className={'mb-1'}>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                            </ul>
                                        </div>
                                    </li>
                                    <li>
                                        <div className={'font-gotham text-xl font-bold'}>Junior Software Developer</div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className={'work2-flow flex flex-row mt-40 mr-170'}>
                    <div className={'flex flex-col'}>
                        <div className={'my-15 mx-10 flex flex-col items-end'}>
                            <div className='mb-10 font-gotham text-2xl tracking-wider'>{'GOODBITS'}</div>
                            <div className={'work1 h-auto w-150 border-2 border-amber-400 font-alan'}>
                                <ul className={'tracking-wider'}>
                                    <li>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                    <li>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                    <li>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                    <li>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={'company2 flex flex-row relative'}>
                        <div className={'h-7 w-7 rounded-full marker2 border-5 border-white bg-linear-to-b from-red-500 to-orange-200'} />
                        <div className={'h-full w-1 bg-linear-to-b from-emerald-200 to-cyan-400 absolute left-3 -z-50'} />
                    </div>
                    <div className={'flex flex-col justify-between ml-5 mr-5'}>
                        <div className={'company1-joined-date font-alan text-lg tracking-wider'}>March, 2020</div>
                        <div className={'company1-joined-date font-alan text-lg tracking-wider'}>January, 2020</div>
                    </div>
                </div>
                
                <div className={'work3-flow flex flex-row mt-40 ml-135'}>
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
                            <div className='mb-10 font-gotham text-2xl tracking-wider'>{'APPSINTEGRA'}</div>
                            <div className={'work1 h-auto w-150 border-2 border-amber-400 font-alan'}>
                                <ul className={'tracking-wider'}>
                                    <li>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                    <li>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                    <li>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
                                    <li>{`Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`}</li>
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
