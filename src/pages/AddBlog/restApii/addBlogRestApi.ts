import axios from 'axios';
import type { BlogApiDataType } from '../types/addBlogFormTypes';
import { BACKEND_URL } from '../../../constants/constants';

export const addBlogDetails = async (blogData: BlogApiDataType) => {

    return await axios.post(`${BACKEND_URL}/blogs/add`, blogData)
    .then((response) => response.data)
    .catch(error => {
        console.log("Add Blogs Error!",error)
        return error;
    });
}
