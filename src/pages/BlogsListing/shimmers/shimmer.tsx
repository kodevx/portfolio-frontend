import React from 'react';

const Shimmer = () => {

    return (
        <div className='animate-pulse'>
            <div className={'flex flex-row justify-center'}>
                <div className={'h-15 w-70 rounded-2xl bg-gray-200'} />
            </div>
            <div className={'flex flex-row justify-center mt-15 mb-12'}>
                <div className={'bg-gray-200 rounded-full h-5 w-15 mr-10'} />
                <div className={'bg-gray-200 rounded-full h-5 w-15 mr-10'} />
                <div className={'bg-gray-200 rounded-full h-5 w-15 mr-10'} />
                <div className={'bg-gray-200 rounded-full h-5 w-15 mr-10'} />
                <div className={'bg-gray-200 rounded-full h-5 w-15 mr-10'} />
            </div>
            <div>
                <div className={'my-20'}>
                    <div className={'grid grid-col-1 lg:grid-cols-2 gap-10'}>
                        <div className={'h-96 w-full rounded-3xl bg-gray-200'} />
                        <div className={'flex flex-col lg:mt-5 mx-4 lg:mx-0'}>
                            <div className={'h-5 w-20 rounded-4xl bg-gray-200'} />
                            <div className={'my-7'}>
                                <div className={'h-7 w-10/12 bg-gray-200 mb-5 rounded-4xl'} />
                                <div className={'h-7 w-8/12 bg-gray-200 mb-5 rounded-4xl'} />
                                <div className={'h-4 w-9/12 bg-gray-200 mt-15 rounded-4xl'} />
                                <div className={'h-4 w-9/12 bg-gray-200 mt-3 rounded-4xl'} />
                                <div className={'h-4 w-7/12 bg-gray-200 mt-3 rounded-4xl'} />
                            </div>
                            <div className={'ml-1.5 mt-3 lg:mt-5 lg:ml-2'}>
                                <div className={'h-3 w-25 mb-3 bg-gray-200 rounded-4xl'} />
                                <div className={'h-3 w-15 bg-gray-200 rounded-4xl'} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className='flex justify-center items-center'>
                    <div className='grid grid-cols-1 lg:grid-cols-3 gap-15 lg:gap-20'>
                        <div className='flex justify-center'>
                            <div className='flex flex-col cursor-pointer'>
                                <div className={'mb-5 lg:mb-0'}>
                                    <div className={'h-100 w-120 bg-gray-200 rounded-4xl'}/>
                                </div>
                                <div className='m-4'>
                                    <div className={'h-5 w-50 bg-gray-200 mb-7 mt-5 rounded-4xl'} />
                                    <div className={'h-4 w-full bg-gray-200 mb-4 rounded-4xl'} />
                                    <div className={'h-4 w-full bg-gray-200 mb-4 rounded-4xl'} />
                                    <div className={'h-4 w-80 bg-gray-200 mb-9 rounded-4xl'} />
                                    <div className={'h-4 w-40 bg-gray-200 mb-4 rounded-4xl'} />
                                    <div className={'h-4 w-20 bg-gray-200 rounded-4xl'} />
                                </div>
                            </div>
                        </div>
                        <div className='flex justify-center'>
                            <div className='flex flex-col cursor-pointer'>
                                <div className={'mb-5 lg:mb-0'}>
                                    <div className={'h-100 w-120 bg-gray-200 rounded-4xl'}/>
                                </div>
                                <div className='m-4'>
                                    <div className={'h-5 w-50 bg-gray-200 mb-7 mt-5 rounded-4xl'} />
                                    <div className={'h-4 w-full bg-gray-200 mb-4 rounded-4xl'} />
                                    <div className={'h-4 w-full bg-gray-200 mb-4 rounded-4xl'} />
                                    <div className={'h-4 w-80 bg-gray-200 mb-9 rounded-4xl'} />
                                    <div className={'h-4 w-40 bg-gray-200 mb-4 rounded-4xl'} />
                                    <div className={'h-4 w-20 bg-gray-200 rounded-4xl'} />
                                </div>
                            </div>
                        </div>
                        <div className='flex justify-center'>
                            <div className='flex flex-col cursor-pointer'>
                                <div className={'mb-5 lg:mb-0'}>
                                    <div className={'h-100 w-120 bg-gray-200 rounded-4xl'}/>
                                </div>
                                <div className='m-4'>
                                    <div className={'h-5 w-50 bg-gray-200 mb-7 mt-5 rounded-4xl'} />
                                    <div className={'h-4 w-full bg-gray-200 mb-4 rounded-4xl'} />
                                    <div className={'h-4 w-full bg-gray-200 mb-4 rounded-4xl'} />
                                    <div className={'h-4 w-80 bg-gray-200 mb-9 rounded-4xl'} />
                                    <div className={'h-4 w-40 bg-gray-200 mb-4 rounded-4xl'} />
                                    <div className={'h-4 w-20 bg-gray-200 rounded-4xl'} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Shimmer;
