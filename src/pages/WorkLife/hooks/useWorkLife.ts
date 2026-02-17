import { useQuery } from '@tanstack/react-query';
import type { useWorkLifeType } from '../types/worklife';

import { handleFetchWorkLife } from '../restapi/workLifeApi';

const useWorkLife = (): useWorkLifeType => {

    const {
        isLoading,
        error,
        data
    } = useQuery({
        queryKey: ['worklife-data'],
        queryFn: () => handleFetchWorkLife()
    });

    console.log("WorkLife Data: ",data);


    return {
        data,
        isLoading,
        error
    }

}

export default useWorkLife;
