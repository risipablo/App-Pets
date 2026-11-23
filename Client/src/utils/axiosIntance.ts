import axios from 'axios'
import { config } from './../config/index';

const axiosInstance = axios.create({
    baseURL:config.Api,
    withCredentials:true
})

axiosInstance.interceptors.request.use((requestConfig) => {
    const token = localStorage.getItem('token')

    if(token){
        requestConfig.headers.Authorization = `Bearer ${token}`
    }

    return requestConfig
})



export default axiosInstance