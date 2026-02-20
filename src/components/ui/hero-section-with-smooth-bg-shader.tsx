import { MeshGradient } from "@paper-design/shaders-react"
import { useEffect, useState } from "react"
import { cn } from "../../lib/utils"

interface HeroSectionProps {
    title?: string
    highlightText?: string
    description?: string
    buttonText?: string
    onButtonClick?: () => void
    colors?: string[]
    distortion?: number
    swirl?: number
    speed?: number
    offsetX?: number
    className?: string
    titleClassName?: string
    descriptionClassName?: string
    buttonClassName?: string
    maxWidth?: string
    veilOpacity?: string
    fontFamily?: string
    fontWeight?: number
}

export function HeroSection({
    title = "Intelligent AI Agents for",
    highlightText = "Smart Brands",
    description = "Transform your brand and evolve it through AI-driven brand guidelines and always up-to-date core components.",
    buttonText = "Join Waitlist",
    onButtonClick,
    colors = ["#72b9bb", "#b5d9d9", "#ffd1bd", "#ffebe0", "#8cc5b8", "#dbf4a4"],
    distortion = 0.8,
    swirl = 0.6,
    speed = 0.42,
    offsetX = 0.08,
    className = "",
    titleClassName = "",
    descriptionClassName = "",
    buttonClassName = "",
    maxWidth = "max-w-6xl",
    veilOpacity = "bg-[#020617]/40 backdrop-blur-[2px]",
    fontFamily = "Inter, sans-serif",
    fontWeight = 900,
}: HeroSectionProps) {
    const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 })
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        const update = () =>
            setDimensions({
                width: window.innerWidth,
                height: window.innerHeight,
            })
        update()
        window.addEventListener("resize", update)
        return () => window.removeEventListener("resize", update)
    }, [])

    const handleButtonClick = () => {
        if (onButtonClick) {
            onButtonClick()
        }
    }

    return (
        <section className={cn("relative w-full min-h-screen overflow-hidden bg-background flex items-center justify-center", className)}>
            <div className="fixed inset-0 w-screen h-screen -z-10">
                {mounted && (
                    <>
                        <MeshGradient
                            width={dimensions.width}
                            height={dimensions.height}
                            colors={colors}
                            distortion={distortion}
                            swirl={swirl}
                            grainMixer={0}
                            grainOverlay={0}
                            speed={speed}
                            offsetX={offsetX}
                        />
                        <div className={cn("absolute inset-0 pointer-events-none transition-opacity duration-1000", veilOpacity)} />
                    </>
                )}
            </div>

            <div className={cn("relative z-10 w-full", maxWidth)}>
                <div className="text-center px-6">
                    <h1
                        className={cn(
                            "font-black text-white text-balance text-5xl sm:text-6xl md:text-8xl xl:text-[120px] leading-[0.9] sm:leading-[0.9] md:leading-[0.9] tracking-tighter mb-8 uppercase",
                            titleClassName
                        )}
                        style={{ fontFamily }}
                    >
                        {title} <br /> <span className="text-gradient drop-shadow-[0_0_30px_var(--primary-glow)]">{highlightText}</span>
                    </h1>
                    <p className={cn("text-lg sm:text-xl text-white/70 text-pretty max-w-2xl mx-auto leading-relaxed mb-12 px-4 font-mono uppercase tracking-widest", descriptionClassName)}>
                        {description}
                    </p>
                    <button
                        onClick={handleButtonClick}
                        className={cn(
                            "group relative px-10 py-6 rounded-full bg-background/80 backdrop-blur-xl border border-white/10 text-xs font-black uppercase tracking-[0.3em] text-white hover:bg-primary hover:text-white hover:border-transparent transition-all duration-500 shadow-[0_0_40px_rgba(0,0,0,0.5)]",
                            buttonClassName
                        )}
                    >
                        <span className="relative z-10">{buttonText}</span>
                        <div className="absolute inset-0 rounded-full bg-primary opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10" />
                    </button>
                </div>
            </div>
        </section>
    )
}
