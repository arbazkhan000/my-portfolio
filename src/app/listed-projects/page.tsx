"use client";
import React from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Badge } from "@/components/ui/badge";

const WorkArchive = () => {
    return (
        <main className="min-h-screen bg-black pt-24 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Navigation Back */}
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-red-800 hover:underline  transition-colors mb-12 font-mono text-xs uppercase tracking-[0.2em]"
                >
                    <ArrowLeft size={16} /> Back to Featured
                </Link>

                {/* Header */}
                <div className="mb-20">
                    <h2 className="text-7xl md:text-9xl font-black uppercase italic leading-none opacity-10 text-white">
                        Archive
                    </h2>
                    <h2 className="text-5xl md:text-7xl font-black uppercase italic leading-none -mt-6 md:-mt-10 text-white">
                        Full Works<span className="text-red-800">/</span>
                    </h2>
                </div>

                {/* --- MASONRY LAYOUT ENGINE --- */}
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            className="break-inside-avoid" // CRITICAL: Isse card beech mein se cut-ta nahi hai
                        >
                            <div className="group relative bg-zinc-950 rounded-3xl overflow-hidden border border-zinc-900/50">
                                {/* Project Image */}
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-auto object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                />

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tech.map((t) => (
                                            <Badge
                                                key={t}
                                                className="bg-white/10 text-[10px] uppercase font-mono border-none text-red-800 font-bold"
                                            >
                                                {t}
                                            </Badge>
                                        ))}
                                    </div>

                                    <h3 className="text-2xl font-black uppercase italic text-white mb-2 leading-none">
                                        {project.title}
                                    </h3>

                                    <p className="text-zinc-400 text-xs mb-6 line-clamp-3">
                                        {project.description}
                                    </p>

                                    <div className="flex gap-4">
                                        <Link
                                            href={project.link}
                                            className="text-white hover:text-red-800 transition-colors"
                                        >
                                            <ExternalLink size={18} />
                                        </Link>
                                        <Link
                                            href={project.github}
                                            className="text-white hover:text-red-800 transition-colors"
                                        >
                                            <FaGithub size={18} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
};

export default WorkArchive;
