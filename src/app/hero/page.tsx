"use client";
import React, { useState, useEffect } from "react";
import { motion, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    // Spring animation for smooth cursor following
    const mouseX = useSpring(0, { stiffness: 150, damping: 20 });
    const mouseY = useSpring(0, { stiffness: 150, damping: 20 });

    useEffect(() => {
        const handleMouseMove = (e:MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <section className="relative h-screen w-full bg-black overflow-hidden flex items-center justify-center">
            {/* --- LAYER 1: Standard Dark Background --- */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <span className="text-zinc-500 font-mono text-xs uppercase tracking-[0.5em] mb-6">
                    Based in India • BCA 2026
                </span>
                <h1 className="text-[12vw] font-black leading-[0.8] uppercase text-zinc-900 select-none italic">
                    Creative <br /> Developer
                </h1>
                <div className="mt-10 flex gap-4">
                    <Button
                        variant="outline"
                        className="rounded-full border-zinc-800 px-8 py-6 uppercase tracking-widest text-xs"
                    >
                        Scroll to Explore
                    </Button>
                </div>
            </div>

            {/* --- LAYER 2: The Masked Reveal (Spider-man Vibe) --- */}
            <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center text-center bg-red-800 pointer-events-none"
                style={{
                    // Clip path creates the circular reveal effect
                    clipPath: `circle(150px at ${mousePos.x}px ${mousePos.y}px)`,
                }}
            >
                <span className="text-black font-mono text-xs uppercase tracking-[0.5em] mb-6 font-bold">
                    Available for Freelance
                </span>
                <h1 className="text-[12vw] font-black leading-[0.8] uppercase text-black select-none italic">
                    Problem <br /> Solver
                </h1>
                <div className="mt-10">
                    <p className="text-black font-bold uppercase tracking-widest text-sm">
                        Next.js Specialist{" "}
                        <ArrowRight className="inline ml-2" />
                    </p>
                </div>
            </motion.div>

            {/* --- LAYER 3: Custom Cursor --- */}
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 border-2 border-white rounded-full pointer-events-none z-[110] mix-blend-difference"
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            />

            {/* Bottom Info Bar */}
            <div className="absolute bottom-10 w-full px-10 flex justify-between items-end mix-blend-difference">
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest">
                    <p>Scroll</p>
                    <p className="text-white">To Discover</p>
                </div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest text-right">
                    <p>Portfolio</p>
                    <p className="text-white">Vol. 1.0</p>
                </div>
            </div>
        </section>
    );
};

export default Hero;
