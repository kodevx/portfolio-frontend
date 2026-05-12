
import axios from "axios";
import { BACKEND_URL } from '../../../constants/constants';

export const handleFetchWorkLife = async () => {
    return await axios.get(`${BACKEND_URL}/work-life/`, {
        timeout: 5000,
        responseType: 'json'
    })
    .then(({ data }) => (data))
    .catch( error => (error))
}
