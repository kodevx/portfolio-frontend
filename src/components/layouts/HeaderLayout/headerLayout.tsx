import React, { useMemo } from 'react';
import { Link } from '@tanstack/react-router';
import Sidebar from '../../common/Sidebar';

import PersonalIcon from '../../common/PersonalIcon';
import { isMobile } from '../../../utils/screenUtils';

import useHeader from './hooks/useHeader';
import Shimmer from './shimmers';

const Header: React.FC = () => {

    const { 
        data, 
        // error, 
        isLoading
    } = useHeader();
    
    const headerElements = useMemo(
        () => (
            isLoading 
                ?   <Shimmer />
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
        <header className={'font-gotham flex flex-row justify-between md:justify-normal md:flex-col'}>
            <div className={'flex self-center mx-8 lg:ml-0 mt-7 mb-2.5'}>
                <Link to={'/'}>
                    <PersonalIcon />
                </Link>
            </div>
            {isMobile ? (
                <div className={'flex justify-end items-center'}>
                    <Sidebar>
                        <div className={'flex flex-col text-2xl p-10'}>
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
