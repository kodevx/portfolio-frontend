import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { ImageType } from '../types/snaps';

import { handleFetchSnapsData } from '../restapi/snapsRestApi';

const useSnaps = () => {

    const [images, setImages] = useState<ImageType[]>([]);

    const { 
        data,
        loading: isLoading,
        error
    } = useQuery({
        queryKey: ['snap-page'],
        queryFn: () => handleFetchSnapsData()
    })

    useEffect(() => {
        setImages(data)
    }, [data])

    console.log("images: ",images);
    
    return {
        isLoading,
        imageData: images
    }
}

export default useSnaps;
