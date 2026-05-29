import React from 'react';

const Footer: React.FC = () => {
    
    return (
        <footer className={'flex flex-col-reverse gap-7 md:gap-3 lg:flex-row justify-between items-center px-5 lg:px-10 py-5'}>
            <div className={'flex flex-row justify-center items-center font-gotham text-[9.0px] md:text-xs text-black'}>
                <div className={'pr-3 tracking-normal md:tracking-widest'}>
                    © 2 0 2 6  /  P O R T F O L I O  /  R O H I T H  N A I R
                </div>
            </div>
            <div className={'font-louis text-[10px] md:text-[17px] tracking-widest'}>
                🧠 Built with<span className={'font-gotham tracking-widest text-[11px] md:text-[17.5px]'}> HUMAN INTELLIGENCE</span>
            </div>
        </footer>
    )
}

export default Footer;
