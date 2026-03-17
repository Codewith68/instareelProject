import "./video.css"
import { useEffect, useRef, useState } from "react"

function formatCount(value) {
    if (typeof value === "number") {
        if (value >= 1000000) {
            return `${(value / 1000000).toFixed(1).replace(".0", "")}M`
        }

        if (value >= 1000) {
            return `${(value / 1000).toFixed(1).replace(".0", "")}K`
        }

        return `${value}`
    }

    return value ?? ""
}

function HeartIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 21s-6.716-4.35-9.192-8.286C.721 9.413 1.42 5.24 4.924 3.64c2.17-.99 4.726-.41 6.29 1.357C12.778 3.23 15.334 2.65 17.504 3.64c3.504 1.6 4.203 5.773 2.116 9.074C18.716 14.164 12 21 12 21Z" fill="currentColor" />
        </svg>
    )
}

function CommentIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2h9A3.5 3.5 0 0 1 20 5.5v7a3.5 3.5 0 0 1-3.5 3.5H11l-4.8 4.1A.75.75 0 0 1 5 19.53V16.7A3.5 3.5 0 0 1 4 12.5v-7Z" fill="currentColor" />
        </svg>
    )
}

function ShareIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21.32 3.38a1 1 0 0 0-1.06-.2L3.58 9.92a1 1 0 0 0 .08 1.88l6.2 2.12 2.12 6.2a1 1 0 0 0 1.88.08l6.74-16.68a1 1 0 0 0-.28-1.14Z" fill="currentColor" />
        </svg>
    )
}

function VolumeOnIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M10.16 5.33A1 1 0 0 1 11.83 6v12a1 1 0 0 1-1.67.75L5.9 15.25H3a1 1 0 0 1-1-1v-4.5a1 1 0 0 1 1-1h2.9l4.26-3.42ZM15.37 8.22a1 1 0 0 1 1.41-.05A5.37 5.37 0 0 1 18.5 12a5.37 5.37 0 0 1-1.72 3.83 1 1 0 0 1-1.36-1.46A3.38 3.38 0 0 0 16.5 12a3.38 3.38 0 0 0-1.08-2.37 1 1 0 0 1-.05-1.41ZM17.9 5.5a1 1 0 0 1 1.4-.05A8.88 8.88 0 0 1 22 12a8.88 8.88 0 0 1-2.7 6.55 1 1 0 1 1-1.35-1.48A6.89 6.89 0 0 0 20 12a6.89 6.89 0 0 0-2.05-5.07 1 1 0 0 1-.05-1.43Z" fill="currentColor" />
        </svg>
    )
}

function VolumeOffIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M10.16 5.33A1 1 0 0 1 11.83 6v12a1 1 0 0 1-1.67.75L5.9 15.25H3a1 1 0 0 1-1-1v-4.5a1 1 0 0 1 1-1h2.9l4.26-3.42Z" fill="currentColor" />
            <path d="m16.2 9.22 1.8 1.78 1.79-1.78a1 1 0 1 1 1.41 1.42L19.4 12.4l1.8 1.79a1 1 0 1 1-1.42 1.41L18 13.82l-1.79 1.78a1 1 0 0 1-1.41-1.41l1.78-1.79-1.78-1.78a1 1 0 0 1 1.4-1.42Z" fill="currentColor" />
        </svg>
    )
}

export default function Video({
    video,
    index,
    url,
    id,
    caption,
    activeVideoId,
    setActiveVideoId,
    isMuted,
    setIsMuted,
}){
    const videoRef=useRef(null)
    const containerRef = useRef(null)
    const [isPaused, setIsPaused] = useState(false)
    const [showPlayIndicator, setShowPlayIndicator] = useState(false)
    const [isLiked, setIsLiked] = useState(false)
    const [showLikeBurst, setShowLikeBurst] = useState(false)
    const playIndicatorTimeoutRef = useRef(null)
    const likeBurstTimeoutRef = useRef(null)
    const lastTapRef = useRef(0)
    const isActive = activeVideoId === id
    const creator = video?.creator ?? video?.username ?? `creator_${index + 1}`
    const baseLikes = video?.likes ?? (index + 1) * 1300
    const likes = formatCount(baseLikes + (isLiked ? 1 : 0))
    const comments = formatCount(video?.comments ?? (index + 1) * 86)
    const shares = formatCount(video?.shares ?? (index + 1) * 12)
    const description = caption || video?.description || "Fresh reel vibes."

    const triggerLikeBurst = () => {
        setShowLikeBurst(true)

        if (likeBurstTimeoutRef.current) {
            window.clearTimeout(likeBurstTimeoutRef.current)
        }

        likeBurstTimeoutRef.current = window.setTimeout(() => {
            setShowLikeBurst(false)
        }, 820)
    }

    useEffect(() => {
        const currentContainer = containerRef.current

        if (!currentContainer) {
            return undefined
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
                    setActiveVideoId(id)
                }
            },
            {
                threshold: [0.4, 0.65, 0.9],
            }
        )

        observer.observe(currentContainer)

        return () => {
            observer.disconnect()
        }
    }, [id, setActiveVideoId])

    useEffect(()=>{
        const currentVideo = videoRef.current

        if (!currentVideo) {
            return undefined
        }

        currentVideo.muted = isMuted

        if(!isActive){
            currentVideo.pause()
            setIsPaused(false)
        }

        if(isActive && !isPaused){
            currentVideo.play().catch(() => {})
        } else {
            currentVideo.pause()
        }

        return undefined
    },[id, isActive, isMuted, isPaused])

    useEffect(() => {
        return () => {
            if (playIndicatorTimeoutRef.current) {
                window.clearTimeout(playIndicatorTimeoutRef.current)
            }

            if (likeBurstTimeoutRef.current) {
                window.clearTimeout(likeBurstTimeoutRef.current)
            }
        }
    }, [])

    const handleVideoClick=()=>{
        const currentTap = Date.now()
        const wasDoubleTap = currentTap - lastTapRef.current < 260
        lastTapRef.current = currentTap

        if (wasDoubleTap) {
            setIsLiked(true)
            setIsPaused(false)
            setShowPlayIndicator(false)
            triggerLikeBurst()
            return
        }

        if (!isActive) {
            setActiveVideoId(id)
            return
        }

        setIsPaused((currentPaused) => {
            const nextPaused = !currentPaused
            setShowPlayIndicator(nextPaused)

            if (playIndicatorTimeoutRef.current) {
                window.clearTimeout(playIndicatorTimeoutRef.current)
            }

            playIndicatorTimeoutRef.current = window.setTimeout(() => {
                setShowPlayIndicator(false)
            }, 900)

            return nextPaused
        })
    }

    const handleMuteToggle = (event) => {
        event.stopPropagation()
        setIsMuted((currentValue) => !currentValue)
    }

    const handleLikeClick = (event) => {
        event.stopPropagation()
        setIsLiked((currentValue) => {
            const nextValue = !currentValue

            if (nextValue) {
                triggerLikeBurst()
            }

            return nextValue
        })
    }

    return (
        <article className="video-slide" ref={containerRef}>
        <div className="video-wrapper">
            <button
                type="button"
                className="video-sound-toggle"
                onClick={handleMuteToggle}
                aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
            >
                {isMuted ? <VolumeOffIcon /> : <VolumeOnIcon />}
            </button>

            {showPlayIndicator && (
                <div className="video-play-indicator" aria-hidden="true">
                    {isPaused ? "Paused" : "Playing"}
                </div>
            )}

            {showLikeBurst && (
                <div className="video-like-burst" aria-hidden="true">
                    <HeartIcon />
                </div>
            )}

            <video 
            className="video-player"
             playsInline
             muted={isMuted}
             loop
             onClick={handleVideoClick}
             ref={videoRef}
            src={url} >
                
            </video>

            <div className="video-overlay">
                <div className="video-meta">
                    <p className="video-author">@{creator}</p>
                    <p className="video-caption">{description}</p>
                    <p className="video-audio">Original audio</p>
                </div>

                <div className="video-actions">
                    <button
                        type="button"
                        className={`video-action-button ${isLiked ? "is-liked" : ""}`}
                        aria-label={isLiked ? "Unlike reel" : "Like reel"}
                        onClick={handleLikeClick}
                    >
                        <HeartIcon />
                        <span>{likes}</span>
                    </button>

                    <button type="button" className="video-action-button" aria-label="Comment on reel">
                        <CommentIcon />
                        <span>{comments}</span>
                    </button>

                    <button type="button" className="video-action-button" aria-label="Share reel">
                        <ShareIcon />
                        <span>{shares}</span>
                    </button>
                </div>
            </div>
        </div>
        </article>
    ) 
}
