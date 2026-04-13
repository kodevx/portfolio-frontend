import React from 'react';

const Footer: React.FC = () => {
    
    return (
        <footer className={'flex flex-col-reverse gap-3 md:flex-row justify-between items-center border-2 border-blue-500 px-10 py-5'}>
            <div className={'flex flex-row justify-center items-center font-gotham text-xs text-black'}>
                <div className={'pr-3 tracking-widest'}>
                    © 2 0 2 6  /  P O R T F O L I O  /  R O H I T H  N A I R
                </div>
            </div>
            <div className={'font-louis text-sm tracking-widest'}>
                🧠 Built with<span className='font-gotham tracking-widest'> HUMAN INTELLIGENCE</span>
            </div>
        </footer>
    )
}

export default Footer;
