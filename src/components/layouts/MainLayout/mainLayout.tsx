import React from 'react';
import gsap from 'gsap';
import Lenis  from 'lenis';
import { ScrollTrigger } from 'gsap/all';
interface MainProps {
    children: React.ReactNode
}

const Main: React.FC<MainProps> = (props) => {

    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf((time * 1500)) 
    });
    gsap.ticker.lagSmoothing(0);

    return (
        <main className={'box-border border-2 border-purple-600 m-10'}>
            {props.children}
        </main>
    )
}

export default Main;
