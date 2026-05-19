import React from 'react';

import gsap from 'gsap';
import { SplitText } from 'gsap/all';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import type { JobRolesTypes } from '../../Home/types/homeTypes';

gsap.registerPlugin(ScrollTrigger);

const TITLE_POSTION_X = '25';

const JobRoles: React.FC<JobRolesTypes> = (props) => {

    const { roles } = props;

    useGSAP(() => {

        const titleHeadings = gsap.utils.toArray<HTMLHeadingElement>('.title-container h2');
        const splits: SplitText[] = [];

        titleHeadings.forEach((heading) => {
            const split = SplitText.create(heading, {
                type: 'chars',
                charClass: 'font-gotham text-4xl'
            })
            splits.push(split);

            split.chars.forEach((char, i) => {
                const charInitialY = i % 2 === 0 ? -150 : 150;

                gsap.set(char, { y: charInitialY });
            })
        });

        const titles = gsap.utils.toArray<HTMLElement>(".title");
 
        titles.forEach((title, index) => {

            const titleContainer = title.querySelector(".title-container");
            const titleContainerInitialX: string = index === 1 ? `-${TITLE_POSTION_X}` : `${TITLE_POSTION_X}`;

            const split = splits[index];
            const charCount = split.chars.length;

            ScrollTrigger.create({
                trigger: title,
                start: "top 90%",
                end: "top -55%",
                scrub: 1,
                markers: false,
                onUpdate: (self) => {
                    const titleContainerX = Number(titleContainerInitialX) - self.progress * Number(titleContainerInitialX);
                    gsap.set(titleContainer, { x: `${titleContainerX}%` });

                    split.chars.forEach((char, index) => {
                      let charStaggerIndex;

                       if(index === 1) {
                        charStaggerIndex = charCount - 1 - index;
                       } else {
                        charStaggerIndex = index;
                       }

                       const charStartDelay = 0.1;
                       const charTimelineSpan = 1 - charStartDelay;
                       const staggerFactor = Math.min(0.75, (charTimelineSpan * 0.75));
                       const delay = charStartDelay * (charStaggerIndex / charCount) * staggerFactor;
                       const duration = charTimelineSpan - (staggerFactor * (charCount - 1)) / charCount;
                       const start = delay;

                       let charProgress = 0;

                       if(self.progress >= start) {
                        charProgress = Math.min(1, (self.progress - start) / duration); 
                       }

                       const charInitialY = index % 2 === 0 ? -150 : 150;
                       const charY = charInitialY - charProgress * charInitialY;

                       gsap.set(char, { y: charY });
                    });
                }
            })

        })
    });

    const headingTitles: React.ReactNode | null = 
        roles && roles.length 
            ?   roles.map((role) => (
                    <div key={role.id} className={`title flex items-center p-20 skew-y-3 ${Number(role.id) % 2 === 0 ? 'bg-lime-100': 'bg-yellow-100'}`}>
                        <div className={'title-container relative h-48 xl:h-72 w-screen flex items-center justify-center will-change-transform'}>
                            <h2 className={'font-gotham lg:text-3xl xl:text-[57px] tracking-widest'}>
                                {role.designation.toUpperCase()}
                            </h2>
                        </div>
                    </div>
                ))
            : null

    return (
        <div>
            {headingTitles}
        </div>
    )
}

export default JobRoles;
