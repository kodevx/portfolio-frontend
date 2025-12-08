import axios from 'axios';
import { BACKEND_URL } from '../../../constants/constants';

export const hangleGetBlogsData = async (signal) => {
    
    const responseData = await axios.get(`${BACKEND_URL}/blogs/`,{
        responseType: 'json',
        signal
    }).then(({ data }) => (
        data
    )).catch(error => {
        console.log("Error on blogs data fetch: ", error)
    });

    return responseData;

}
