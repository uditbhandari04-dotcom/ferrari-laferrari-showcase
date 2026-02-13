"use client";

import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import { carData } from "@/data/carData";

interface FerrariExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function FerrariExperience({ scrollYProgress }: FerrariExperienceProps) {
    // Phase 1: Hero (0% - 33%)
    const heroOpacity = useTransform(scrollYProgress, [0, 0.25, 0.33], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.33], [0, -50]);
    const heroScale = useTransform(scrollYProgress, [0, 0.33], [1, 0.9]);

    // Phase 2: Design (33% - 66%)
    const designOpacity = useTransform(
        scrollYProgress,
        [0.33, 0.4, 0.6, 0.66],
        [0, 1, 1, 0]
    );
    const designY = useTransform(scrollYProgress, [0.33, 0.4, 0.6, 0.66], [50, 0, 0, -50]);

    // Phase 3: Engine (66% - 100%)
    const engineOpacity = useTransform(scrollYProgress, [0.66, 0.75, 1], [0, 1, 1]);
    const engineY = useTransform(scrollYProgress, [0.66, 0.75], [50, 0]);

    return (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-center items-center w-full h-full">
            {/* Hero Section */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
                className="absolute flex flex-col items-center text-center space-y-4"
            >
                <h1 className="text-6xl md:text-8xl font-orbitron font-black tracking-tighter uppercase">
                    {carData.hero.title}
                </h1>
                <p className="text-pagani-gold text-2xl font-rajdhani tracking-widest">
                    {carData.hero.price}
                </p>
                <p className="text-gray-400 text-sm tracking-[0.2em] uppercase">
                    {carData.hero.subtitle}
                </p>
            </motion.div>

            {/* Design Section */}
            <motion.div
                style={{ opacity: designOpacity, y: designY }}
                className="absolute left-10 md:left-20 max-w-lg space-y-6"
            >
                <h2 className="text-5xl md:text-7xl font-orbitron font-bold text-white/90">
                    {carData.design.title}
                </h2>
                <div className="border-l-2 border-pagani-gold pl-6 space-y-2">
                    <h3 className="text-2xl text-pagani-gold font-rajdhani uppercase tracking-widest">
                        {carData.design.heading}
                    </h3>
                    <p className="text-gray-300 font-rajdhani text-lg leading-relaxed">
                        {carData.design.description}
                    </p>
                </div>
            </motion.div>

            {/* Engine Section */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY }}
                className="absolute right-10 md:right-20 text-right space-y-8"
            >
                <h2 className="text-5xl md:text-7xl font-orbitron font-bold text-white/90">
                    {carData.engine.title}
                </h2>
                <div className="space-y-4">
                    <h3 className="text-2xl text-pagani-gold font-rajdhani uppercase tracking-widest border-b border-pagani-gold/50 pb-2 inline-block">
                        {carData.engine.heading}
                    </h3>
                    <div className="flex flex-col items-end gap-2">
                        {carData.engine.specs.map((spec, i) => (
                            <div key={i} className="flex gap-4 text-xl font-rajdhani">
                                <span className="text-gray-500 uppercase text-sm tracking-wider flex items-center">
                                    {spec.label}
                                </span>
                                <span className="text-white font-bold">{spec.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
