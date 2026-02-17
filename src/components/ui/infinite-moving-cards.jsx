import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const InfiniteMovingCards = ({
    items,
    direction = "left",
    speed = "fast",
    pauseOnHover = true,
    className,
}) => {
    const containerRef = useRef(null);
    const scrollerRef = useRef(null);
    const [start, setStart] = useState(false);

    useEffect(() => {
        addAnimation();
    }, []);

    const addAnimation = () => {
        if (containerRef.current && scrollerRef.current) {
            const scrollerContent = Array.from(scrollerRef.current.children);

            // Duplicate items for seamless loop if not already duplicated
            // To prevent issues, we check if children count is > initial length
            // But since this runs on mount, we can duplicate safely.
            // Reset content first to avoid multiply-adding

            // Clean way: check a ref or attribute.
            if (scrollerRef.current.getAttribute("data-cloned") === "true") return;

            scrollerContent.forEach((item) => {
                const duplicatedItem = item.cloneNode(true);
                if (scrollerRef.current) {
                    scrollerRef.current.appendChild(duplicatedItem);
                }
            });

            scrollerRef.current.setAttribute("data-cloned", "true");

            getDirection();
            getSpeed();
            setStart(true);
        }
    };

    const getDirection = () => {
        if (containerRef.current) {
            if (direction === "left") {
                containerRef.current.style.setProperty("--animation-direction", "forwards");
            } else {
                containerRef.current.style.setProperty("--animation-direction", "reverse");
            }
        }
    };

    const getSpeed = () => {
        if (containerRef.current) {
            if (speed === "fast") {
                containerRef.current.style.setProperty("--animation-duration", "20s");
            } else if (speed === "normal") {
                containerRef.current.style.setProperty("--animation-duration", "40s");
            } else {
                containerRef.current.style.setProperty("--animation-duration", "80s");
            }
        }
    };

    return (
        <div
            ref={containerRef}
            className={cn(
                "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
                className
            )}
        >
            <ul
                ref={scrollerRef}
                className={cn(
                    "flex min-w-full shrink-0 gap-16 py-4 w-max flex-nowrap",
                    start && "animate-scroll",
                    pauseOnHover && "hover:[animation-play-state:paused]"
                )}
            >
                {items.map((item, idx) => (
                    <li
                        className="w-[150px] max-w-full relative flex-shrink-0 flex items-center justify-center transition-all duration-300 opacity-50 hover:opacity-100 filter grayscale hover:grayscale-0"
                        key={idx}
                    >
                        {item.element ? item.element : (
                            // Fallback for image objects
                            <img
                                src={item.src}
                                alt={item.alt || ""}
                                className="h-10 w-auto object-contain"
                            />
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};
