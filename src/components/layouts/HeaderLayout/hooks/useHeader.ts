import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { BACKEND_URL } from '../../../../constants/constants';
interface HeaderLinks {
    id: string
    name: string
    url_link: string
}
interface useHeaderProps {
    data: HeaderLinks[]
    isLoading: boolean
    error: boolean
}

const useHeader = () : useHeaderProps => {

    const { 
        isPending, 
        error: queryError, 
        data: headerData 
    } = useQuery({
        queryKey: ['headerData'],
        queryFn: async ({ signal }) => {

            const responseData = await axios.get(`${BACKEND_URL}/header-data/`, {
                responseType: 'json',
                signal
            })
            .then(({ data }) => (data))
            .catch(error => (error));

            return responseData;
        },
    });
    
    console.log("headerData: ",headerData);
    console.log("queryError: ",queryError);
    console.log("isPending: ",isPending);

    return {
        error: false,
        isLoading: isPending,
        data: headerData
    }
}

export default useHeader;
