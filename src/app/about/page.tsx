"use client";
import React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { User, GraduationCap, MapPin, Code } from "lucide-react";
import { aboutData } from "@/data/portfolio";

const About = () => {
    const {
        title,
        subtitle,
        profileImage,
        name,
        classTag,
        bio,
        education,
        location,
        skills,
        marqueeText,
    } = aboutData;

    return (
        <section
            id="about"
            className="py-24 px-6 bg-background text-foreground overflow-hidden"
        >
            <div className="max-w-7xl mx-auto">
                {/* --- Unified Section Header --- */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
                    <div>
                        <h2 className="text-7xl md:text-9xl font-black uppercase italic leading-none opacity-10">
                            {title}
                        </h2>
                        <h2 className="text-5xl md:text-7xl font-black uppercase italic leading-none -mt-6 md:-mt-10">
                            {subtitle.replace("/", "")}
                            <span className="text-red-800">/</span>
                        </h2>
                    </div>
                    <p className="text-muted-foreground font-mono text-sm uppercase tracking-widest max-w-xs text-right">
                        Behind the code: My journey, education, and technical
                        arsenal.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="relative w-full aspect-square md:aspect-[4/5] bg-card rounded-3xl overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10 opacity-60" />
                            <img
                                src={profileImage}
                                alt="Profile"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                            />
                            <div className="absolute bottom-8 left-8 z-20">
                                <Badge className="bg-primary text-background border-none px-4 py-1 mb-2 font-bold uppercase">
                                    {classTag}
                                </Badge>
                                <p className="text-2xl font-bold italic">
                                    {name}{" "}
                                    
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="space-y-12 pt-10">
                        <div className="space-y-6">
                            <h3 className="text-red-800 font-mono text-xs uppercase tracking-[0.3em] flex items-center gap-2">
                                <User size={14} /> Who am I?
                            </h3>
                            <p className="text-xl md:text-3xl leading-relaxed font-medium">
                                {bio
                                    .split("BCA student")
                                    .map((part, i, arr) => (
                                        <React.Fragment key={i}>
                                            {part}
                                            {i < arr.length - 1 && (
                                                <span className="underline decoration-red-800 decoration-4 underline-offset-8 text-red-800">
                                                    BCA student
                                                </span>
                                            )}
                                        </React.Fragment>
                                    ))}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-border">
                            <div>
                                <h4 className="text-xs font-mono text-muted-foreground uppercase mb-3 flex items-center gap-2">
                                    <GraduationCap
                                        size={14}
                                        className="text-primary"
                                    />{" "}
                                    Education
                                </h4>
                                <p className="text-sm font-bold">
                                    {education.degree}
                                </p>
                                <p className="text-muted-foreground text-xs mt-1 italic">
                                    {education.year}
                                </p>
                            </div>
                            <div>
                                <h4 className="text-xs font-mono text-muted-foreground uppercase mb-3 flex items-center gap-2">
                                    <MapPin
                                        size={14}
                                        className="text-primary"
                                    />{" "}
                                    Location
                                </h4>
                                <p className="text-sm font-bold">
                                    {location.city}
                                </p>
                                <p className="text-muted-foreground text-xs mt-1 italic">
                                    {location.status}
                                </p>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-border">
                            <h3 className="text-muted-foreground font-mono text-xs uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
                                <Code size={14} className="text-primary" />{" "}
                                Current Stack
                            </h3>
                            <div className="space-y-6">
                                {skills.map((skill, i) => (
                                    <div
                                        key={i}
                                        className="flex flex-col sm:flex-row items-start border-b border-border pb-6 last:border-0"
                                    >
                                        <span className="w-full sm:w-32 text-[10px] font-mono text-muted-foreground uppercase mb-2">
                                            {skill.category}
                                        </span>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2 flex-1">
                                            {skill.items.map((item) => (
                                                <span
                                                    key={item}
                                                    className="text-sm font-black hover:text-primary transition-colors cursor-default"
                                                >
                                                    {item}{" "}
                                                    <span className="text-primary/30 ml-1">
                                                        /
                                                    </span>
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Animated Marquee */}
                <div className="pt-24 overflow-hidden opacity-10">
                    <motion.div
                        initial={{ x: 0 }}
                        animate={{ x: "-50%" }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="flex whitespace-nowrap"
                    >
                        <h2 className="text-[10vw] font-black uppercase italic text-primary px-10">
                            {marqueeText}
                        </h2>
                        <h2 className="text-[10vw] font-black uppercase italic text-primary px-10">
                            {marqueeText}
                        </h2>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;