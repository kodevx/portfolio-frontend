import axios from "axios";
import { BACKEND_URL } from "../../../constants/constants";

export const handleFetchSnapsData = async () => {
    return await axios.get(`${BACKEND_URL}/snaps/`,{
        responseType: 'json',
        timeout: 5000
    })
    .then(({ data }) => (data))
    .catch((err) =>  console.log("Error in get request of snaps : ",err));
}