"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Hero() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <section className="relative h-screen w-full bg-black flex items-center justify-center overflow-hidden">
            {/* Background Text/Image (Default) */}
            <div className="absolute inset-0 flex items-center justify-center grayscale opacity-30">
                <h1 className="text-[15vw] font-bold text-white">PORTFOLIO</h1>
            </div>

            {/* Masked Version (Visible only under cursor) */}
            <motion.div
                className="absolute inset-0 flex items-center justify-center bg-red-600 pointer-events-none"
                style={{
                    clipPath: `circle(150px at ${mousePos.x}px ${mousePos.y}px)`,
                }}
            >
                <h1 className="text-[15vw] font-bold text-white">CREATIVE</h1>
            </motion.div>

            <div className="relative z-10 text-center">
                <p className="text-xl uppercase tracking-widest text-gray-400">
                    Next.js • GSAP • Framer
                </p>
            </div>
        </section>
    );
}
