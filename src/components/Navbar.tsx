// "use client";
// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import { Menu, X } from "lucide-react";
// import Link from "next/link";

// const Navbar = () => {
//     const [isScrolled, setIsScrolled] = useState(false);
//     const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//     // Scroll detect karne ke liye logic
//     useEffect(() => {
//         const handleScroll = () => {
//             setIsScrolled(window.scrollY > 50);
//         };
//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     const navLinks = [
//         { name: "Home", href: "/" },
//         { name: "Services", href: "#services" },
//         { name: "Work", href: "#work" },
//         { name: "About", href: "#about" },
//         { name: "Contact", href: "#contact" },
//     ];

//     return (
//         <>
//             <motion.nav
//                 initial={{ y: -100 }}
//                 animate={{ y: 0 }}
//                 transition={{ duration: 0.5 }}
//                 className={`fixed top-0 w-full z-[100] transition-all  duration-300 px-6 py-4 ${
//                     isScrolled
//                         ? "bg-black/80 backdrop-blur-md border-b border-white/10"
//                         : "bg-transparent"
//                 }`}
//             >
//                 <div className="max-w-7xl mx-auto flex justify-between items-center">
//                     {/* Logo - Reference video style */}
//                     <Link href="/" className="group">
//                         <h1 className="text-xl font-black tracking-tighter uppercase mix-blend-difference text-white">
//                             M.FAWZI{" "}
//                             <span className="text-red-600 group-hover:animate-pulse">
//                                 .
//                             </span>
//                         </h1>
//                     </Link>

//                     {/* Desktop Nav - Clean & Spaced */}
//                     <div className="hidden md:flex items-center gap-8">
//                         {navLinks.map((link) => (
//                             <Link
//                                 key={link.name}
//                                 href={link.href}
//                                 className=" font-bold text-[1vw]  leading-[0.8] mix-blend-difference  select-none italic uppercase tracking-[0.2em] text-zinc-400 hover:text-black transition-colors"
//                             >
//                                 {link.name}
//                             </Link>
//                         ))}
//                         <Button
//                             variant="outline"
//                             className="rounded-full border-zinc-800 hover:bg-white hover:text-black transition-all duration-500 uppercase text-[1vw] tracking-widest px-6"
//                         >
//                             Resume
//                         </Button>
//                     </div>

//                     {/* Mobile Menu Toggle */}
//                     <div className="md:hidden">
//                         <Button
//                             variant="ghost"
//                             size="icon"
//                             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//                             className="text-white"
//                         >
//                             {mobileMenuOpen ? <X /> : <Menu />}
//                         </Button>
//                     </div>
//                 </div>
//             </motion.nav>

//             {/* Mobile Menu Overlay - Full Screen Style like the video */}
//             <AnimatePresence>
//                 {mobileMenuOpen && (
//                     <motion.div
//                         initial={{ x: "100%" }}
//                         animate={{ x: 0 }}
//                         exit={{ x: "100%" }}
//                         transition={{
//                             type: "spring",
//                             damping: 25,
//                             stiffness: 200,
//                         }}
//                         className="fixed inset-0 z-[90] bg-black flex flex-col items-center justify-center gap-8"
//                     >
//                         {navLinks.map((link) => (
//                             <Link
//                                 key={link.name}
//                                 href={link.href}
//                                 onClick={() => setMobileMenuOpen(false)}
//                                 className="text-4xl font-bold uppercase hover:italic hover:text-red-600 transition-all"
//                             >
//                                 {link.name}
//                             </Link>
//                         ))}
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </>
//     );
// };

// export default Navbar;

"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, Download } from "lucide-react"; // Download icon add kiya
import Link from "next/link";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Services", href: "#services" },
        { name: "Work", href: "#work" },
        { name: "About", href: "#about" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={`fixed top-0 w-full z-[100] transition-all duration-300 px-6 py-4 ${
                    isScrolled
                        ? "bg-black/80 backdrop-blur-md border-b border-white/10"
                        : "bg-transparent"
                }`}
            >
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link href="/" className="group">
                        <h1 className="text-xl font-black tracking-tighter uppercase mix-blend-difference text-white">
                            M.Arbaz{" "}
                            <span className="text-red-800 group-hover:animate-pulse">
                                .
                            </span>
                        </h1>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="font-bold text-[1vw] italic uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}

                        {/* Resume Download Button with Icon Animation */}
                        <a
                            href="/resume.pdf"
                            download="Mohamed_Fawzi_Resume.pdf"
                        >
                            <Button
                                variant="outline"
                                className="group relative overflow-hidden rounded-full border-zinc-800 hover:bg-white hover:text-black transition-all duration-500 uppercase text-[1vw] tracking-widest px-8 py-6 flex items-center gap-2"
                            >
                                {/* Text Layer */}
                                <span className="relative z-10 font-bold">
                                    Resume
                                </span>

                                {/* Icon Wrapper */}
                                <div className="relative flex items-center justify-center overflow-hidden h-4 w-4">
                                    <motion.div
                                        initial={{ y: 20, opacity: 0 }} // Shuruat mein niche aur invisible
                                        whileHover={{ y: 0, opacity: 1 }} // Button hover par upar aayega
                                        // Sabse zaroori: Parent (Button) ke hover par trigger karne ke liye
                                        animate={mobileMenuOpen ? {} : {}} // Ye line force refresh ke liye hai, par asli magic niche hai
                                        className="inline-flex"
                                    >
                                        {/* Hum Framer Motion ke variants use karenge taaki 
            parent hover se child animate ho sake */}
                                    </motion.div>

                                    {/* --- Optimized Approach with Variants --- */}
                                    <motion.div
                                        variants={{
                                            initial: { y: 20, opacity: 0 },
                                            hovered: { y: 0, opacity: 1 },
                                        }}
                                        initial="initial"
                                        whileHover="hovered"
                                        // Button ke class mein 'group' hone ki wajah se hum ye bhi kar sakte hain
                                        className="flex items-center"
                                    >
                                        <Download size={16} strokeWidth={3} />
                                    </motion.div>
                                </div>
                            </Button>
                        </a>
                    </div>

                    <div className="md:hidden">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="text-white"
                        >
                            {mobileMenuOpen ? <X /> : <Menu />}
                        </Button>
                    </div>
                </div>
            </motion.nav>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{
                            type: "spring",
                            damping: 25,
                            stiffness: 200,
                        }}
                        className="fixed inset-0 z-[90] bg-black flex flex-col items-center justify-center gap-8"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-4xl font-bold uppercase hover:italic hover:text-red-600 transition-all"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;