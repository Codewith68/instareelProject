import { getAllVideos } from "@/apis/videos";
import { useQuery } from "@tanstack/react-query";

export default function useFetchAllVideos() {
    const { 
        data:videos,
        error:isvideoError,
        isFetching:isvideoFetching,
        isFetched:isvideoFetched,
     } = useQuery({
        queryKey: ['videos'],
        queryFn: getAllVideos,
        cacheTime: 0, // no cache
    })
    return {
        videos,
        isvideoError,
        isvideoFetching,
        isvideoFetched,
    }
}