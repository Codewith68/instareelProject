import "./video.css"
import { useEffect, useRef } from "react"

export default function Video({
    url,
    id,
    caption,
    playing,
    setPlaying,
}){
    console.log(url)

    const videoRef=useRef(null)

    useEffect(()=>{
        if(playing!==id){
            videoRef.current.pause()
        }
        else{
            videoRef.current.play()
        }
    },[playing])
    const handelClick=()=>{
        if(!playing){
            setPlaying(id)
        }else{
            setPlaying(null)
        }
        console.log("clicked")
    }
    return (
        <div className="video-wrapper">
            <video 
            className="video-player"
             loop
             onClick={handelClick}
             ref={videoRef}
            src={url} >
                
            </video>
        </div>
    )
}
