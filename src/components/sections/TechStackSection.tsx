"use client";

import { motion } from "framer-motion";
import {
    Cpu,
    Database,
    Code,
    Layers,
    Wrench,
    Terminal
} from "lucide-react";
import { BentoGrid, BentoGridItem } from "@/components/ui/BentoGrid";
import GlitchText from "@/components/ui/GlitchText";

const skills = [
    {
        title: "Programming Languages",
        description: "SQL, C, C++, Python with NumPy and OpenCV basics for data processing and computer vision.",
        icon: <Code className="w-6 h-6" />,
        colSpan: 1,
        header: (
            <div className="flex items-center justify-center h-20 gap-4">
                {["C", "C++", "🐍"].map((lang, i) => (
                    <motion.div
                        key={lang}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                        className="px-3 py-1 rounded-lg bg-accent-blue/20 border border-accent-blue/30 text-accent-blue font-mono text-sm"
                    >
                        {lang}
                    </motion.div>
                ))}
            </div>
        ),
    },
    {
        title: "Electronics & Core ECE",
        description: "Digital Electronics, Analog Circuits, Signals & Systems, Microprocessors & Microcontrollers, Basic VLSI concepts.",
        icon: <Cpu className="w-6 h-6" />,
        colSpan: 1,
        header: (
            <div className="flex items-center justify-center h-20">
                <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="relative"
                >
                    <Cpu className="w-12 h-12 text-accent-purple" />
                    <motion.div
                        className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    />
                </motion.div>
            </div>
        ),
    },
    {
        title: "Hardware Platforms",
        description: "Hands-on experience with Arduino Uno and ESP32 for IoT and embedded projects.",
        icon: <Layers className="w-6 h-6" />,
        colSpan: 1,
        header: (
            <div className="flex items-center justify-center h-20 gap-6">
                <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-4xl"
                >
                    🔌
                </motion.div>
                <div className="flex flex-col gap-1">
                    <span className="px-2 py-0.5 text-xs rounded bg-accent-cyan/20 text-accent-cyan">Arduino</span>
                    <span className="px-2 py-0.5 text-xs rounded bg-accent-purple/20 text-accent-purple">ESP32</span>
                </div>
            </div>
        ),
    },
    {
        title: "Tools & Software",
        description: "LTspice for circuit simulation, VS Code for development, Git & GitHub for version control.",
        icon: <Wrench className="w-6 h-6" />,
        colSpan: 1,
        header: (
            <div className="flex items-center justify-center h-20 gap-2">
                {[Wrench, Terminal, Database].map((Icon, i) => (
                    <motion.div
                        key={i}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                        className="p-2 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20"
                    >
                        <Icon className="w-5 h-5 text-accent-cyan" />
                    </motion.div>
                ))}
            </div>
        ),
    },
    {
        title: "Python for Data Science",
        description: "NumPy for numerical computing, OpenCV basics for image processing and computer vision applications.",
        icon: <Database className="w-6 h-6" />,
        colSpan: 2,
        header: (
            <div className="flex items-center justify-center h-24 gap-6">
                <motion.div
                    animate={{
                        rotateY: [0, 180, 360],
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="text-5xl"
                >
                    🐍
                </motion.div>
                <div className="flex flex-col gap-2">
                    {["NumPy", "OpenCV"].map((lib, i) => (
                        <motion.div
                            key={lib}
                            initial={{ width: 0 }}
                            animate={{ width: [0, 100, 100, 0] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: i * 0.5,
                                times: [0, 0.4, 0.8, 1]
                            }}
                            className="flex items-center gap-2"
                        >
                            <span className="text-xs text-foreground-muted whitespace-nowrap">{lib}</span>
                            <div className="h-1 bg-gradient-to-r from-accent-cyan to-transparent rounded-full flex-1" />
                        </motion.div>
                    ))}
                </div>
            </div>
        ),
    },
];

export function TechStackSection() {
    return (
        <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-dots opacity-30" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                        viewport={{ once: false, amount: 0.2 }}
                        className="text-accent-cyan text-sm uppercase tracking-widest mb-4 block"
                    >
                        Technical Skills
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                        viewport={{ once: false, amount: 0.2 }}
                        className="heading-lg text-foreground mb-4"
                    >
                        My <GlitchText speed={0.8} enableOnHover={true} className="text-gradient-accent inline-block">Tech Stack</GlitchText>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                        viewport={{ once: false, amount: 0.2 }}
                        className="body-lg text-foreground-muted max-w-2xl mx-auto"
                    >
                        Building embedded systems and IoT solutions with a strong foundation in electronics
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        viewport={{ once: false, amount: 0.2 }}
                        className="w-24 h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto rounded-full mt-6"
                    />
                </div>

                {/* Bento Grid */}
                <BentoGrid className="gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                            viewport={{ once: false, amount: 0.2 }}
                            className={skill.colSpan === 2 ? "md:col-span-2" : ""}
                        >
                            <BentoGridItem
                                title={skill.title}
                                description={skill.description}
                                icon={skill.icon}
                                header={skill.header}
                                className="h-full border-glass-border/50 hover:border-accent-cyan/30 transition-all duration-500"
                            />
                        </motion.div>
                    ))}
                </BentoGrid>

                {/* Extra Technical Tags */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="mt-12 flex flex-wrap justify-center gap-3"
                >
                    {[
                        "SQL", "C", "C++", "Python", "NumPy", "OpenCV",
                        "Digital Electronics", "Analog Circuits", "Signals & Systems",
                        "Microprocessors", "Microcontrollers", "VLSI Basics",
                        "Arduino Uno", "ESP32", "LTspice", "VS Code", "Git", "GitHub"
                    ].map((tag, i) => (
                        <motion.span
                            key={tag}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            viewport={{ once: false, amount: 0.2 }}
                            whileHover={{ scale: 1.05, y: -2 }}
                            className="px-4 py-2 rounded-full text-sm bg-midnight-light/60 border border-glass-border text-foreground-muted hover:border-accent-cyan/50 hover:text-accent-cyan transition-all cursor-default"
                        >
                            {tag}
                        </motion.span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
