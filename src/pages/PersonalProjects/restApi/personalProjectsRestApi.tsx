
import { BACKEND_URL } from "../../../constants/constants"
import axios from "axios"

export const handleFetchPersonalProjects = async () => {
    return await axios.get(`${BACKEND_URL}/personal-projects/`, {
        timeout: 5000,
        responseType: 'json'
    })
    .then(({ data }) => (data))
    .catch(({ err }) => {
        console.log("Error in get request of project details: ",err);
    });
}