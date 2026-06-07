import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/all';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import type { WorkTimelineType } from '../../types/worklife';

import { getRefinedDateStringFormat } from '../../../../utils/getRefinedDate';

gsap.registerPlugin(ScrollTrigger);

const WorkTimelineMobile: React.FC<WorkTimelineType> = (props) => {

    const { data } = props;

    useGSAP(() => {
        const titleSplit = new SplitText('.work-title', { type: 'chars, words' });
        const majorsTitleSplit = new SplitText('.majors-title', { type: 'chars, words' });

        const work1flowElement: HTMLElement = document.querySelector(".work1-flow") as HTMLElement;
        const company1Element: HTMLElement = document.querySelector(".company1") as HTMLElement;

        const work2flowElement: HTMLElement = document.querySelector(".work2-flow") as HTMLElement;
        const company2Element: HTMLElement | null = document.querySelector(".company2") as HTMLElement;

                
        const work3flowElement: HTMLElement = document.querySelector(".work3-flow") as HTMLElement;
        const company3Element: HTMLElement | null = document.querySelector(".company3") as HTMLElement;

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
                    end: () => `+=${work1flowElement.offsetHeight}`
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
                    start: "top 38%",
                    pinType: "transform",
                    end: () => `+=${company1Element.offsetHeight}`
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
                    end: () => `+=${work2flowElement.offsetHeight}`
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
                    start: "top 38%",
                    pinType: "transform",
                    end: () => `+=${company2Element.offsetHeight}`
                }
            })
            .fromTo('.work3-flow', {
                yPercent: '0',
                opacity: 0,
                scrollTrigger: {
                    // markers: true,
                    trigger: '.work3-flow',
                    start: "top 50%",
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
                    end: () => `+=${work3flowElement.offsetHeight}`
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
                    start: "top 43%",
                    end: () => `+=${company3Element.offsetHeight}`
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
        <div className={'history-root flex flex-col justify-center items-center mb-1 lg:mb-20'}>
            <div className={'work-title font-gotham text-4xl tracking-wider my-25'}>
                {'WORK LIFE'}
            </div>
            <div className={'work-timline-path flex flex-col justify-center items-start'}>
                <div className={'work1-flow flex flex-row ml-10'}>
                    <div className={'flex flex-row relative company1'}>
                        <div className={'h-7 w-7 rounded-full marker1 border-5 border-white bg-linear-to-b from-amber-500 to-yellow-300 z-40'} />
                        <div className={'h-full w-1 bg-linear-to-b from-cyan-100 to-sky-400 absolute left-3 -z-50'} />
                    </div>
                    <div className={'flex flex-col'}>
                        <div className={'company1-joined-date font-alan text-lg tracking-wider ml-4'}>
                            {data ? getRefinedDateStringFormat(data[0].end_date) : null}
                        </div>
                        <div className={'my-10 mx-10'}>
                            <div className={'mb-10'}>
                                <div className='mb-1 font-gotham text-2xl tracking-wider'>
                                    {data ? data[0].name: null}
                                </div>
                                <div className='font-alan text-lg tracking-wider'>
                                    {data ? data[0].location : null}
                                </div>
                            </div>
                            <div className={'work1 h-auto w-full font-alan'}>
                                <div className={'tracking-wider text-justify'}>
                                    {data && (
                                        <>
                                            <div 
                                                className={'mb-5 [&>div]:font-gotham [&>div]:text-xl [&>div]:mb-3 [&>div]:font-bold [&>ul]:list-disc [&>ul]:ml-6 [&>ul>li]:mb-3'} 
                                                dangerouslySetInnerHTML={{ __html: data[0].third_designation ?? "" }} 
                                            />
                                            <div 
                                                className={'mb-5 [&>div]:font-gotham [&>div]:text-xl [&>div]:mb-3 [&>div]:font-bold [&>ul]:list-disc [&>ul]:ml-6 [&>ul>li]:mb-3'} 
                                                dangerouslySetInnerHTML={{ __html: data[0].second_designation ?? "" }} 
                                            />
                                            <div 
                                                className={'mb-5 [&>div]:font-gotham [&>div]:text-xl [&>div]:mb-3 [&>div]:font-bold [&>ul]:list-disc [&>ul]:ml-6 [&>ul>li]:mb-3'} 
                                                dangerouslySetInnerHTML={{ __html: data[0].first_designation ?? "" }} 
                                            />
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className={'company1-joined-date font-alan text-lg tracking-wider ml-4'}>
                            {data ? getRefinedDateStringFormat(data[0].start_date) : null}
                        </div>
                    </div>
                </div>

                <div className={'work2-flow flex flex-row ml-10 mt-5'}>
                    <div className={'flex flex-row relative company2'}>
                        <div className={'h-7 w-7 rounded-full marker2 border-5 border-white bg-linear-to-b from-red-500 to-orange-200 z-20'} />
                        <div className={'h-full w-1 bg-linear-to-b from-emerald-200 to-cyan-400 absolute left-3 -z-50'} />
                    </div>
                    <div className={'flex flex-col'}>
                        <div className={'company2-joined-date font-alan text-lg tracking-wider ml-4 mt-5'}>
                            {data ? getRefinedDateStringFormat(data[1].end_date) : null}
                        </div>
                        <div className={'my-10 mx-10'}>
                            <div className={'mb-10'}>
                                <div className='mb-1 font-gotham text-2xl tracking-wider'>
                                    {data ? data[1].name: null}
                                </div>
                                <div className='font-alan text-lg tracking-wider'>
                                    {data ? data[1].location : null}
                                </div>
                            </div>
                            <div className={'work1 h-auto w-full font-alan'}>
                                <div className={'tracking-wider text-justify'}>
                                    <div>
                                        {data && (
                                            <div 
                                                className={'mb-5 [&>div]:font-gotham [&>div]:text-xl [&>div]:mb-3 [&>div]:font-bold [&>ul]:list-disc [&>ul]:ml-6 [&>ul>li]:mb-1'} 
                                                dangerouslySetInnerHTML={{ __html: data[1].first_designation }} 
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={'company2-joined-date font-alan text-lg tracking-wider ml-4 mb-5'}>
                           {data ? getRefinedDateStringFormat(data[1].start_date) : null}
                        </div>
                    </div>
                </div>
                
                <div className={'work3-flow flex flex-row ml-10 mt-7'}>
                    <div className={'flex flex-row relative company3'}>
                        <div className={'h-7 w-7 rounded-full marker3 border-5 border-white bg-linear-to-b from-sky-400 to-cyan-200'} />
                        <div className={'h-full w-1 bg-linear-to-b from-blue-500 to-purple-100 absolute left-3 -z-50'} />
                    </div>
                    <div className={'flex flex-col'}>
                        <div className={'company3-joined-date font-alan text-lg tracking-wider ml-4 mt-4'}>
                            {data ? getRefinedDateStringFormat(data[2].end_date) : null}
                        </div>
                        <div className={'my-15 mx-10'}>
                            <div className={'mb-10'}>
                                <div className='mb-1 font-gotham text-2xl tracking-wider'>{data && data[2].name}</div>
                                <div className='font-alan text-lg tracking-wider'>{data && data[2].location}</div>
                            </div>
                            <div className={'text-justify'}>
                                {data && (
                                    <div 
                                        className={'work1 tracking-wider h-auto w-full font-alan [&>div]:font-gotham [&>div]:text-xl [&>div]:mb-3 [&>div]:font-bold [&>div]:tracking-wider [&>ul]:list-disc [&>ul]:ml-6 [&>ul>li]:mb-1'} 
                                        dangerouslySetInnerHTML={{ __html: data[2].first_designation }} 
                                    />
                                )}
                            </div>
                        </div>
                        <div className={'compny3-joined-date font-alan text-lg tracking-wider ml-4 mb-4'}>
                            {data ? getRefinedDateStringFormat(data[2].start_date) : null}
                        </div>
                    </div>
                </div>
            </div>
            <div className={'work-title font-alan text-xl tracking-wider my-30 self-center text-center'}>
                {data && data[3].first_designation}
            </div>
        </div>
    )
}

export default WorkTimelineMobile;
