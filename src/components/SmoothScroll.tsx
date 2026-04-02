"use client";

import Lenis from "lenis";
import { ReactNode, useEffect, useRef } from "react";

type SmoothScrollProps = {
    children: ReactNode;
};

export default function SmoothScroll({ children }: SmoothScrollProps) {
    const lenisRef = useRef<Lenis | null>(null);
    const rafId = useRef<number | null>(null);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2, // smoother & realistic
            smoothWheel: true,
        });

        lenisRef.current = lenis;

        const raf = (time: number) => {
            lenis.raf(time);
            rafId.current = requestAnimationFrame(raf);
        };

        rafId.current = requestAnimationFrame(raf);

        return () => {
            if (rafId.current) cancelAnimationFrame(rafId.current);
            lenis.destroy();
        };
    }, []);

    return <>{children}</>;
}
