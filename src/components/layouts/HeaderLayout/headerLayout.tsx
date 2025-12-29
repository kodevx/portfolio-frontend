import React, { useMemo } from 'react';
import { Link } from '@tanstack/react-router';

import PersonalIcon from '../../common/PersonalIcon';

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
                        <Link id={data.id} to={data.url_link} className={'tracking-wider'}>
                            {data.name.toUpperCase()}
                        </Link>
                    ))
        ), 
        [data, isLoading]
    ); 

    return (
        <header className='border-2 border-red-500 font-gotham flex flex-col'>
            <div className='flex self-center mt-7 mb-2.5'>
                <PersonalIcon />
            </div>
            <div className={'flex flex-row justify-evenly md:mx-[100px] lg:mx-[50px] xl:mx-[290px] my-4'}>
                {headerElements}
            </div>
        </header>
    )
}

export default Header;
