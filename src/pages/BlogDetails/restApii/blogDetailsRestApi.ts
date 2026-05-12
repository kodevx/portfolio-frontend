import axios from 'axios';
import { BACKEND_URL } from '../../../constants/constants';

export const fetchBlogDetails = async (id: number) => {

    return await axios.get(`${BACKEND_URL}/blogs/${id}`, {
        timeout: 5000,
        responseType: 'json'
    })
    .then(({ data }) => (data))
    .catch(error => {
        console.log("Fetch Blogs Data Error!",error)
    });

}
