import gsap from 'gsap'; 
import { useGSAP } from '@gsap/react';

const LoadingPage = (props) => {

    useGSAP(() => {
        gsap.to('.bounce-ball', {
            yPercent: 100,
            duration: 0.5,
            ease: 'back',
            scale: 1.4,
            stagger: {
                from: 'random',
                each: 0.1,
                yoyo: true,
                repeat: -1,
            }
        });
    }, []);

    return (
        <div className={'h-screen w-full flex flex-col justify-center items-center'}>
            <div className={'flex flex-row'}> 
                <div className={'bounce-ball h-5 w-5 rounded-full mx-3 bg-linear-to-r from-yellow-500 via-orange-500 to-red-500'} />
                <div className={'bounce-ball h-5 w-5 rounded-full mx-3 bg-linear-to-r from-lime-500 via-green-500 to-emerald-500'} />
                <div className={'bounce-ball h-5 w-5 rounded-full mx-3 bg-linear-to-r from-blue-500 via-cyan-500 to-teal-500'} />
                <div className={'bounce-ball h-5 w-5 rounded-full ml-3 bg-linear-to-r from-pink-500 via-red-500 to-orange-500'} />
            </div>
            <div className={'font-gotham text-md mt-10 tracking-widest'}>
                <span>{'A L M O S T'}</span>
                <span className={'ml-5'}>{'T H E R E'}</span>
            </div>
        </div>
    )
}

export default LoadingPage;

