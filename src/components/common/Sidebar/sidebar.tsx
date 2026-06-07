import React, { useCallback } from 'react';
import Button from "../Button";

import CLOSE_ICON from './icons/closeIcon.png';

import HamburgerIcon from './icons/hamburger.png';

import type { SidebarType, RightStyleType } from "./types/sidebar";

const Sidebar: React.FC<SidebarType> = (props) => {

    const [isOpen, setIsOpen] = React.useState<boolean>(false);
    const [rightPositionValue, setRightPositionValue] = React.useState<RightStyleType>('-right-full');

    const handleSidebar = useCallback(
        () => {
            if(isOpen) {
                setRightPositionValue('-right-full');
            } else {
                setRightPositionValue('right-0');
            }
            setIsOpen(prevState => !prevState);
        },
        [isOpen, setRightPositionValue, setIsOpen]
    );

    return (
        <div>
            <Button
                type={'button'}
                handleClick={handleSidebar}
                style={'flex justify-center items-center h-20 w-20 cursor-pointer'}
            >
                <img src={HamburgerIcon} className={'h-10 w-10'} />
            </Button>
            <aside>
                <div 
                    id={'sidebar'}
                    className={`fixed top-0 ${rightPositionValue} backdrop-blur-2xl h-screen w-full transition-[right] delay-75 duration-500 ease-in-out z-50`}
                >
                    <div>
                        <div className={'flex justify-end items-center p-10'}>
                            <Button
                                type={'button'}
                                style={'flex justify-center items-center cursor-pointer'}
                                handleClick={handleSidebar}
                            >
                                <img src={CLOSE_ICON} className={'h-15 w-15'} alt={'close-icon'} />
                            </Button>
                        </div>
                        <div onClick={() => { handleSidebar(); }}>
                            {props.children}
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    )
}

export default Sidebar;
