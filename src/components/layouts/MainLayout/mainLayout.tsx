import React from 'react';

interface MainProps {
    children: React.ReactNode
}

const Main: React.FC<MainProps> = (props) => {

    return (
        <main className='border-2 border-purple-600 h-screen m-10'>
            {props.children}
        </main>
    )
}

export default Main;
