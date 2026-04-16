import React, { useMemo } from 'react';
import { Link } from '@tanstack/react-router';
import Sidebar from '../../common/Sidebar';

import PersonalIcon from '../../common/PersonalIcon';
import { isMobile } from '../../../utils/screenUtils';

import useHeader from './hooks/useHeader';

const Header: React.FC = (props) => {

    const { 
        data, 
        error, 
        isLoading
    } = useHeader();
    
    const headerElements = useMemo(
        () => (
            isLoading 
                ?   <div>{'Shimmer...'}</div>
                :   data.map((data) => (
                        <Link id={data.id} to={data.url_link} className={'font-gotham tracking-widest xs:text-sm xs:pb-10'}>
                            <div className={'flex justify-center p-5 h-auto w-auto rounded-full'}>
                                {data.name.toUpperCase()}
                            </div>
                        </Link>
                    ))
        ), 
        [data, isLoading]
    ); 

    return (
        <header className={'border-2 border-red-500 font-gotham flex flex-row justify-between md:justify-normal md:flex-col'}>
            <div className={'flex self-center mt-7 mb-2.5'}>
                <PersonalIcon />
            </div>
            {isMobile ? (
                <div className={'flex justify-end items-center'}>
                    <Sidebar>
                        <div className={'flex flex-col text-5xl p-10'}>
                            {headerElements}
                        </div>
                    </Sidebar>
                </div>
            ) : (
                <div className={'flex flex-row justify-evenly md:mx-[100px] lg:mx-[50px] xl:mx-[290px] my-4'}>
                    {headerElements}
                </div>
            )}
        </header>
    )
}

export default Header;
