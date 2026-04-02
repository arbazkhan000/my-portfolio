"use client";
import { motion } from "framer-motion";

const projectData = [
    { title: "Baga Store", category: "E-commerce", size: "md:col-span-2" },
    { title: "Social App", category: "React.js", size: "md:col-span-1" },
    { title: "Campus Control", category: "Management", size: "md:col-span-1" },
    { title: "Gaming Hub", category: "Next.js", size: "md:col-span-2" },
];

export default function Projects() {
    return (
        <section className="p-10 bg-black text-white">
            <h2 className="text-6xl font-bold mb-10 italic">WORK/</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {projectData.map((project, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 0.98 }}
                        className={`h-[400px] bg-neutral-900 border border-neutral-800 rounded-2xl p-8 flex flex-col justify-end ${project.size}`}
                    >
                        <p className="text-sm text-red-500 uppercase">
                            {project.category}
                        </p>
                        <h3 className="text-3xl font-bold">{project.title}</h3>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
