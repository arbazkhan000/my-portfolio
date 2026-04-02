

"use client";
import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ArrowUpRight } from "lucide-react"; 
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { projects } from "@/data/portfolio";

const Projects = () => {
   
    const featuredProjects = projects.slice(0, 3);

    return (
        <section id="work" className="py-24 px-6 bg-black">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="text-7xl md:text-9xl font-black uppercase italic leading-none opacity-20">
                            Selected
                        </h2>
                        <h2 className="text-5xl md:text-7xl font-black uppercase italic leading-none -mt-6 md:-mt-10">
                            Works<span className="text-primary">/</span>
                        </h2>
                    </div>
                    <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest max-w-xs text-right leading-relaxed">
                        A curated selection of my favorite projects and
                        experiments.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
                    {featuredProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={project.size}
                        >
                            <Card className="group bg-zinc-950 border-zinc-900 overflow-hidden h-[500px] relative border-none rounded-3xl">
                                <div className="absolute inset-0 z-0">
                                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-all duration-500 z-10" />
                                    <motion.img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>

                                <CardContent className="relative z-20 h-full flex flex-col justify-end p-8 md:p-12">
                                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {project.tech.map((t) => (
                                                <Badge
                                                    key={t}
                                                    className="bg-white/10 backdrop-blur-md text-white border-none text-[10px] uppercase font-mono"
                                                >
                                                    {t}
                                                </Badge>
                                            ))}
                                        </div>

                                        <h3 className="text-3xl md:text-5xl font-black uppercase italic mb-4 text-white leading-tight">
                                            {project.title}
                                        </h3>

                                        <p className="text-zinc-300 text-sm md:text-base mb-6 max-w-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            {project.description}
                                        </p>

                                        <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            <Link
                                                href={project.link}
                                                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors"
                                            >
                                                Live Site{" "}
                                                <ExternalLink size={14} />
                                            </Link>
                                            <Link
                                                href={project.github}
                                                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors"
                                            >
                                                Code <FaGithub size={14} />
                                            </Link>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* --- The "View Entire Archive" Button --- */}
                <div className="mt-20 flex justify-center">
                    <Link href="/listed-projects">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group flex items-center gap-4 px-10 py-5 border border-zinc-800 rounded-full hover:border-primary transition-all duration-500 overflow-hidden cursor-pointer"
                        >
                            <span className="text-xs font-black uppercase tracking-[0.3em] group-hover:text-primary transition-colors">
                                View Entire Archive
                            </span>
                            <div className="bg-primary p-2 rounded-full text-background group-hover:rotate-45 transition-transform duration-300">
                                <ArrowUpRight size={18} />
                            </div>
                        </motion.div>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Projects;