import React from 'react';
import { SplitText } from 'gsap/all';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(useGSAP, SplitText);
import type { HoverTextAnimateProps } from './types/hoverTextAnimate';


const HoverTextAnimate: React.FC<HoverTextAnimateProps> = (props) => {
    
    const { 
        hoverText, 
        initialText 
    } = props;

    let initialTextSplit: SplitText;
    let hoverTextSplit: SplitText;

    useGSAP(() => {
        initialTextSplit = new SplitText('.initialText', { type: 'chars, words', autoSplit: true });
        hoverTextSplit = new SplitText('.hoverText', { type: 'chars, words', autoSplit: true });
    }, [])


    const handleOnMouseOver = () => {
        gsap.to(initialTextSplit.chars, {
            yPercent: -100,
            stagger: 0.04,
            duration: 0.4
        });
        gsap.to(hoverTextSplit.chars, {
            yPercent: -100,
            stagger: 0.04,
            duration: 0.4
        });
    }

    const handleOnMouseLeave = () => {
        gsap.to(initialTextSplit.chars, {
            yPercent: 0,
            stagger: 0.04,
            duration: 0.4
        });
        gsap.to(hoverTextSplit.chars, {
            yPercent: 0,
            stagger: 0.04,
            duration: 0.4
        });
    }
    
    return (
        <div
            className={'hover-text-container will-change-transform block'}
            onMouseLeave={handleOnMouseLeave}
            onMouseOver={handleOnMouseOver}
        >
            <div className={'hover-text initialText'}>
                {initialText}
            </div>
            <div className={'hover-text hoverText'} area-hidden={true}>
                {hoverText}
            </div>
        </div>
    )
}

export default HoverTextAnimate;