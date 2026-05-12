import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

import { handleFetchContactDetails } from '../restApii/contactRestApi';

import type { Contact, useContactType } from '../types/useContactTypes';

const useContact = (): useContactType => {

    const [contactData, setContactData] = React.useState<Contact | null>(null);

    const { 
        isLoading, 
        data: contactDetailsData,
        error: contactDetailsError
    } = useQuery({
        queryKey: ['contact-data'],
        queryFn: () => handleFetchContactDetails()
    });

    useEffect(
        () => {
            if(
                contactDetailsData && 
                contactDetailsData.length > 0
            ) {
                setContactData(contactDetailsData[0])
            }
        }, 
        [contactDetailsData]
    );

    return {
        isLoading,
        contactData,
        contactDetailsError
    }
}

export default useContact;
