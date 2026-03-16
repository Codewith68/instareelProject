import { getAllVideos } from "@/apis/videos";
import { useQuery } from "@tanstack/react-query";

export default function useFetchAllVideos() {
    const { 
        data,
        error:isvideoError,
        isFetching:isvideoFetching,
        isFetched:isvideoFetched,
     } = useQuery({
        queryKey: ['videos'],
        queryFn: getAllVideos,
        cacheTime: 0, // no cache
    })
    const videos = Array.isArray(data)
        ? data
        : Array.isArray(data?.videos)
            ? data.videos
            : Array.isArray(data?.data)
                ? data.data
                : [];
    return {
        videos,
        isvideoError,
        isvideoFetching,
        isvideoFetched,
    }
}
