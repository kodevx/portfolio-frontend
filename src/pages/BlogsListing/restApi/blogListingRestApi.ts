import axios from 'axios';
import { BACKEND_URL } from '../../../constants/constants';

export const fetchBlogs = async (categoryId: number) => {

        return await axios.get(`${BACKEND_URL}/blogs/category/${categoryId}`, {
            timeout: 5000,
            responseType: 'json'
        })
        .then(({ data }) => (
            data
        )).catch((error) => {
            console.log("Fetch Blogs Data Error!", error)
        });
        
}

export const fetchBlogCategories = async () => {

    return await axios.get(`${BACKEND_URL}/blog-categories/`, {
            timeout: 5000,
            responseType: 'json'
        }).then(({ data }) => (
            data
        )).catch(error => {
            if(axios.isCancel(error)) {
                console.log("Error on blogs data fetch: ", error)
            }
        });

}

