import React from "react";
import { motion } from "framer-motion";
import { Star } from 'lucide-react';

export const TestimonialsColumn = ({
    className,
    testimonials,
    duration = 10,
}) => {
    return (
        <div className={className}>
            <motion.div
                animate={{
                    y: "-50%",
                }}
                transition={{
                    duration: duration,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop",
                }}
                className="flex flex-col gap-6 pb-6"
            >
                {/* Double array for seamless loop */}
                {[...testimonials, ...testimonials].map((testimonial, index) => (
                    <div
                        key={`${testimonial.id}-${index}`}
                        className="p-6 rounded-2xl border border-white/5 bg-brand-card/30 backdrop-blur-sm hover:bg-brand-card/50 hover:border-brand-accent/30 transition-all duration-300"
                    >
                        {/* Stars */}
                        <div className="flex gap-0.5 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-3.5 h-3.5 ${i < Math.floor(testimonial.rating)
                                        ? "text-[#FFD700] fill-[#FFD700]"
                                        : "text-brand-border"
                                        }`}
                                />
                            ))}
                        </div>

                        <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-4 font-light italic">
                            "{testimonial.text}"
                        </p>

                        <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                            <div className="flex flex-col min-w-0">
                                <span className="font-heading font-semibold text-white text-sm truncate">
                                    {testimonial.name}
                                </span>
                                <span className="text-xs text-brand-muted truncate font-medium">
                                    {testimonial.service}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};
