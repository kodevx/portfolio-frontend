import axios from 'axios';
import { BACKEND_URL } from '../../../constants/constants';

export const handleFetchContactDetails = async () => {

    return await axios.get(`${BACKEND_URL}/contact/`, {
        timeout: 5000,
        responseType: 'json'
    })
    .then(({ data }) => (data))
    .catch(err => {
        console.log("Error in get request of contact details: ",err);
    });
}
