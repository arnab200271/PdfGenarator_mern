import axios from "axios";
import { baseUrl } from "../apiUrl/apiUrl";


const AxiosInstance = axios.create({
    baseURL:baseUrl
})
export default AxiosInstance