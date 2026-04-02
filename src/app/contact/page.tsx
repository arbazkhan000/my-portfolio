"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiSend } from "react-icons/fi";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactData } from "@/data/portfolio";

const Contact = () => {
    return (
        <section id="contact" className="py-24 px-6 bg-black text-white">
            <div className="max-w-7xl mx-auto">
                {/* --- Unified Section Header --- */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
                    <div>
                        <h2 className="text-7xl md:text-9xl font-black uppercase italic leading-none opacity-10">
                            Get In
                        </h2>
                        <h2 className="text-5xl md:text-7xl font-black uppercase italic leading-none -mt-6 md:-mt-10">
                            Touch<span className="text-red-800">/</span>
                        </h2>
                    </div>
                    <Badge className="bg-primary text-background font-bold px-4 py-1 uppercase tracking-tighter">
                        Available for projects
                    </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="flex flex-col justify-between"
                    >
                        {contactData && (
                            <>
                                <div>
                                    <p className="text-zinc-400 text-xl mb-12 max-w-md italic">
                                        Let's turn your vision into a
                                        high-performance digital reality.
                                    </p>

                                    <div className="space-y-8">
                                        <div className="group cursor-pointer">
                                            <p className="text-muted-foreground font-mono text-[10px] uppercase tracking-widest mb-2">
                                                Email Me
                                            </p>
                                            <a
                                                href={`mailto:${contactData.email}`}
                                                className="text-2xl md:text-3xl font-bold text-red-800 underline underline-offset-8 decoration-border"
                                            >
                                                {contactData.email}
                                            </a>
                                        </div>

                                        <div className="group cursor-pointer">
                                            <p className="text-muted-foreground font-mono text-[10px] uppercase tracking-widest mb-2">
                                                WhatsApp
                                            </p>
                                            <a
                                                href={`tel:${contactData.whatsapp}`}
                                                className="text-2xl md:text-3xl font-bold text-red-800 underline underline-offset-8 decoration-border"
                                            >
                                                {contactData.whatsapp}
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-6 mt-16 pt-8 border-t border-border">
                                    <a
                                        href="#"
                                        className="hover:text-red-800 transition-transform hover:-translate-y-1"
                                    >
                                        <FaLinkedin size={24} />
                                    </a>
                                    <a
                                        href="#"
                                        className="hover:text-red-800 transition-transform hover:-translate-y-1"
                                    >
                                        <FaGithub size={24} />
                                    </a>
                                    <a
                                        href="#"
                                        className="hover:text-red-800 transition-transform hover:-translate-y-1"
                                    >
                                        <FaInstagram size={24} />
                                    </a>
                                </div>
                            </>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="bg-card p-8 md:p-12 rounded-3xl border border-border shadow-2xl relative"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label className="text-[10px] font-mono uppercase text-muted-foreground ml-1">
                                        Name
                                    </Label>
                                    <Input
                                        className="py-6 rounded-xl"
                                        placeholder="M. Fawzi"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-[10px] font-mono uppercase text-muted-foreground ml-1">
                                        Email
                                    </Label>
                                    <Input
                                        className="py-6 rounded-xl"
                                        placeholder="hello@fawzi.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-[10px] font-mono uppercase text-muted-foreground ml-1">
                                    Message
                                </Label>
                                <Textarea
                                    className="min-h-[150px] rounded-xl"
                                    placeholder="How can I help you?"
                                />
                            </div>

                            <Button className="w-full py-8 text-lg font-black uppercase italic rounded-xl group hover:bg-red-800 transition-colors">
                                Send Message
                                <FiSend className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;