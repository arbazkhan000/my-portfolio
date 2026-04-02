"use client";
import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { services } from "@/data/portfolio";
import {
    Layers,
    Server,
    Database,
    ShieldCheck,
    Cpu,
    Globe,
} from "lucide-react";

// Icon mapping helper
const iconMap = {
    Layers: <Layers className="w-8 h-8 transition-colors duration-500" />,
    Server: <Server className="w-8 h-8 transition-colors duration-500" />,
    Database: <Database className="w-8 h-8 transition-colors duration-500" />,
    ShieldCheck: (
        <ShieldCheck className="w-8 h-8 transition-colors duration-500" />
    ),
    Cpu: <Cpu className="w-8 h-8 transition-colors duration-500" />,
    Globe: <Globe className="w-8 h-8 transition-colors duration-500" />,
};

const Services = () => {
    return (
        <section
            id="services"
            className="py-24 px-6 bg-background relative overflow-hidden"
        >
            <div className="max-w-7xl mx-auto relative z-10">
                {/* --- Unified Section Header --- */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
                    <div>
                        <h2 className="text-7xl md:text-9xl font-black uppercase italic leading-none opacity-10">
                            Digital
                        </h2>
                        <h2 className="text-5xl md:text-7xl font-black uppercase italic leading-none -mt-6 md:-mt-10">
                            Capabilities<span className="text-red-800">/</span>
                        </h2>
                    </div>
                    <p className="text-muted-foreground font-mono text-sm uppercase tracking-widest max-w-xs text-right leading-relaxed">
                        Combining technical logic with aesthetic design to build
                        scalable digital products.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="group bg-card/40 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 h-full overflow-hidden relative rounded-3xl">
                                {/* Dynamic Gradient Glow */}
                                <div
                                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                                />

                                <CardContent className="p-10 md:p-12 flex flex-col justify-between h-full relative z-10">
                                    <div>
                                        <div className="mb-10 flex justify-between items-start">
                                            {/* Icon box - Stays Electric Blue but box color changes on hover */}
                                            <div className="p-4 bg-background/80 rounded-2xl border border-border group-hover:scale-110 group-hover:bg-primary/10 group-hover:border-primary transition-all duration-500 text-primary">
                                                {
                                                    iconMap[
                                                        service.iconName as keyof typeof iconMap
                                                    ]
                                                }
                                            </div>
                                            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                                                {service.category}
                                            </span>
                                        </div>

                                        <h3 className="text-3xl md:text-4xl font-bold mb-6 uppercase italic group-hover:translate-x-2 transition-transform duration-500">
                                            {service.title}
                                        </h3>

                                        <p className="text-muted-foreground text-lg leading-relaxed mb-10 group-hover:text-foreground transition-colors">
                                            {service.description}
                                        </p>
                                    </div>

                                    {/* Technology Badges */}
                                    <div className="flex flex-wrap gap-2 pt-8 border-t border-border/50">
                                        {service.tech.map((t) => (
                                            <Badge
                                                key={t}
                                                variant="outline"
                                                className="bg-transparent hover:bg-primary hover:text-background transition-colors text-[10px] font-mono py-1 px-3 border-border hover:border-primary"
                                            >
                                                {t}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
