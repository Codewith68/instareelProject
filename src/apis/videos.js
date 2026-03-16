import axiosInstance from "@/config/axiosConfig.js";

export const getAllVideos=async ()=>{
    try {
        const response=await axiosInstance.get("/videos");
        console.log(response.data);
        return response.data;
    } catch (error) {
            console.log("Error while fetching videos",error);
    
    }
}