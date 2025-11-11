import React, { useMemo } from 'react';
import { Link } from '@tanstack/react-router';

import PersonalIcon from '../../customComponents/PersonalIcon';

import useHeader from '../../hooks/Header';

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
                        <Link id={data.id} to={data.link} className={'tracking-wider'}>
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
            <div className='flex flex-row justify-evenly mx-[400px] my-2.5'>
                {headerElements}
            </div>
        </header>
    )
}

export default Header;
