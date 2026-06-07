import React from 'react';
import PERSONAL_ICON from './icons/rn1.png';

const PersonalIcon: React.FC = () => {
    return (
        <div>
            <img src={PERSONAL_ICON} className={'h-14 w-auto'} alt={'personal-icon'} />
        </div>
    )
}

export default PersonalIcon;