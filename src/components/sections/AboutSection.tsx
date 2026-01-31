"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Users, Lightbulb, Cpu, Brain } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/GlassmorphismCard";
import GlitchText from "@/components/ui/GlitchText";

const highlights = [
    {
        icon: GraduationCap,
        title: "ECE Student",
        description: "B.Tech in Electronics & Communication with Data Science specialization",
    },
    {
        icon: Brain,
        title: "Embedded Systems",
        description: "Hands-on experience with Arduino, ESP32 & IoT projects",
    },
    {
        icon: Cpu,
        title: "IoT & Edge AI",
        description: "Converting theoretical concepts into real-world applications",
    },
    {
        icon: Award,
        title: "IEEE Secretary",
        description: "IEEE MTTS Student Chapter Secretary 2026",
    },
    {
        icon: Users,
        title: "Class Representative",
        description: "Led class of 60 students (2024-2025)",
    },
    {
        icon: Lightbulb,
        title: "Problem Solver",
        description: "Passionate about building practical engineering solutions",
    },
];



export function AboutSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section
            id="about"
            ref={containerRef}
            className="relative py-24 md:py-32 overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-midnight-light/20 to-background" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="text-center mb-16"
                >
                    <span className="text-accent-cyan text-sm uppercase tracking-widest mb-4 block">
                        About Me
                    </span>
                    <h2 className="heading-lg text-foreground mb-4">
                        Aspiring <GlitchText speed={0.8} enableOnHover={true} className="text-gradient inline-block">Hardware Engineer</GlitchText>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-accent-cyan to-accent-blue mx-auto rounded-full" />
                </motion.div>

                {/* Main Content Split: Bio & Profile */}
                <div className="grid lg:grid-cols-2 gap-12 mb-16">
                    {/* Left Column: Bio & Core Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                        viewport={{ once: false, amount: 0.2 }}
                        className="space-y-6 flex flex-col"
                    >
                        <GlassmorphismCard className="p-8">
                            <h3 className="heading-md text-foreground mb-4">
                                Hello, World! 👋
                            </h3>
                            <div className="space-y-4 text-foreground-muted body-md">
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.1 }}
                                    viewport={{ once: false, amount: 0.2 }}
                                >
                                    I&apos;m <span className="text-accent-cyan font-semibold">Megha Sara Baiju</span>,
                                    a passionate <span className="text-foreground">Electronics and Communication Engineering</span> student with strong interests in <span className="text-foreground">embedded systems, IoT, and applied AI</span>.
                                </motion.p>
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    viewport={{ once: false, amount: 0.2 }}
                                >
                                    I enjoy converting <span className="text-accent-blue">theoretical concepts into real-world applications</span> through hands-on projects. Currently focused on <span className="text-accent-purple">microcontrollers, edge AI, and sensor-based systems</span>.
                                </motion.p>
                            </div>
                        </GlassmorphismCard>

                        {/* Education Highlight */}
                        <GlassmorphismCard className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="text-sm font-semibold text-accent-cyan uppercase tracking-wider mb-1">
                                        🎓 Academic Journey
                                    </h4>
                                    <p className="text-sm text-foreground-muted">Electronics & Communication Engineering (DS)</p>
                                    <p className="text-xs text-foreground-dim">SRM Institute of Science and Technology</p>
                                </div>
                                <div className="text-right pl-4 border-l border-glass-border">
                                    <span className="text-3xl font-bold text-gradient">3rd</span>
                                    <p className="text-[10px] text-foreground-muted uppercase tracking-tighter">Year (2023-27)</p>
                                </div>
                            </div>
                        </GlassmorphismCard>

                        {/* Quick Stats Grid */}
                        <motion.div
                            className="grid grid-cols-2 gap-4 flex-1"
                        >
                            {/* IoT Box */}
                            <GlassmorphismCard className="p-5 flex flex-col justify-between overflow-hidden relative group hover:border-accent-cyan/40 transition-colors h-full">
                                <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500"
                                    style={{ backgroundImage: "radial-gradient(#06b6d4 1px, transparent 1px)", backgroundSize: "12px 12px" }}
                                />
                                <div className="absolute -right-4 -top-4 w-20 h-20 bg-accent-cyan/10 rounded-full blur-2xl group-hover:bg-accent-cyan/20 transition-all duration-500" />
                                <div className="p-2.5 w-fit rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 mb-3 group-hover:scale-110 transition-transform duration-300">
                                    <Cpu className="w-5 h-5 text-accent-cyan" />
                                </div>
                                <div>
                                    <p className="text-xl font-black text-foreground mb-1">IoT</p>
                                    <div className="h-0.5 w-8 bg-accent-cyan/30 mb-2 group-hover:w-full transition-all duration-500" />
                                    <p className="text-[10px] text-foreground-muted font-bold uppercase tracking-wider">Arduino & ESP32</p>
                                </div>
                            </GlassmorphismCard>

                            {/* Python Box */}
                            <GlassmorphismCard className="p-5 flex flex-col justify-between overflow-hidden relative group hover:border-accent-purple/40 transition-colors h-full">
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 bg-gradient-to-t from-accent-purple via-transparent to-transparent" />
                                <div className="absolute -left-4 -bottom-4 w-20 h-20 bg-accent-purple/10 rounded-full blur-2xl group-hover:bg-accent-purple/20 transition-all duration-500" />
                                <div className="p-2.5 w-fit rounded-lg bg-accent-purple/10 border border-accent-purple/20 mb-3 group-hover:scale-110 transition-transform duration-300">
                                    <Brain className="w-5 h-5 text-accent-purple" />
                                </div>
                                <div>
                                    <p className="text-xl font-black text-foreground mb-1">Python</p>
                                    <div className="h-0.5 w-8 bg-accent-purple/30 mb-2 group-hover:w-full transition-all duration-500" />
                                    <p className="text-[10px] text-foreground-muted font-bold uppercase tracking-wider">NumPy & OpenCV</p>
                                </div>
                            </GlassmorphismCard>
                        </motion.div>
                    </motion.div>

                    {/* Right Column: Profile Visual */}
                    <div className="h-full">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                            viewport={{ once: false, amount: 0.2 }}
                            className="h-full"
                        >
                            <GlassmorphismCard className="relative overflow-hidden p-0 group h-full flex flex-col justify-center">
                                {/* Background & Effects */}
                                <div className="absolute inset-0 bg-gradient-to-b from-accent-cyan/5 via-midnight to-accent-blue/5" />
                                <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />

                                <div className="relative z-10 p-8 flex flex-col items-center">
                                    {/* Reactor Core - Compact */}
                                    <div className="relative mb-6 group cursor-pointer">
                                        <div className="absolute inset-0 bg-accent-cyan/20 rounded-full blur-xl group-hover:bg-accent-cyan/40 transition-all duration-500" />
                                        <div className="relative w-24 h-24 rounded-full bg-midnight/90 border border-accent-cyan/30 flex items-center justify-center overflow-hidden">
                                            <div className="absolute inset-0 border-2 border-dashed border-accent-cyan/20 animate-[spin_10s_linear_infinite]" />
                                            <div className="absolute inset-2 border border-accent-blue/30 rounded-full animate-[spin_8s_linear_infinite_reverse]" />
                                            <span className="text-3xl">👩‍💻</span>
                                        </div>
                                    </div>

                                    {/* Identity Block */}
                                    <div className="text-center w-full">
                                        <h4 className="heading-sm text-foreground mb-1 uppercase tracking-tight">Megha Sara Baiju</h4>
                                        <div className="flex items-center justify-center gap-2 mb-4">
                                            <div className="h-px w-8 bg-gradient-to-r from-transparent to-accent-cyan/50" />
                                            <p className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest whitespace-nowrap">Embedded • IoT • Edge AI</p>
                                            <div className="h-px w-8 bg-gradient-to-l from-transparent to-accent-cyan/50" />
                                        </div>

                                        {/* Status Badge */}
                                        <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-accent-cyan/5 border border-accent-cyan/20 backdrop-blur-sm">
                                            <span className="relative flex h-1.5 w-1.5">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-cyan"></span>
                                            </span>
                                            <span className="text-[10px] text-accent-cyan font-bold uppercase tracking-wider">Open to Internships</span>
                                        </div>

                                        {/* Status Grid Footer */}
                                        <div className="grid grid-cols-3 gap-px w-full bg-accent-cyan/10 rounded-lg overflow-hidden border border-accent-cyan/10">
                                            {[
                                                { label: "Location", value: "Chennai" },
                                                { label: "Role", value: "IEEE Sec" },
                                                { label: "Focus", value: "R&D" }
                                            ].map((stat) => (
                                                <div key={stat.label} className="bg-midnight/50 p-3 hover:bg-accent-cyan/5 transition-colors">
                                                    <p className="text-[9px] text-foreground-muted uppercase tracking-wider mb-0.5">{stat.label}</p>
                                                    <p className="text-xs font-semibold text-foreground">{stat.value}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </GlassmorphismCard>
                        </motion.div>
                    </div>
                </div>

                {/* Highlights Grid - Full Width Bottom Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {highlights.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                            viewport={{ once: false, amount: 0.2 }}
                        >
                            <GlassmorphismCard className="p-6 h-full hover:border-accent-cyan/50 transition-colors group">
                                <div className="flex flex-col h-full">
                                    <div className="p-3 rounded-xl bg-gradient-to-br from-accent-cyan/20 to-accent-blue/20 w-fit mb-4 group-hover:scale-110 transition-transform">
                                        <item.icon className="w-6 h-6 text-accent-cyan" />
                                    </div>
                                    <h4 className="heading-sm text-foreground mb-2">{item.title}</h4>
                                    <p className="text-sm text-foreground-muted leading-relaxed">{item.description}</p>
                                </div>
                            </GlassmorphismCard>
                        </motion.div>
                    ))}
                </div>

                {/* Career Objective */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="mt-16"
                >
                    <GlassmorphismCard className="p-8 text-center">
                        <h3 className="heading-sm text-foreground mb-4">🎯 Career Objective</h3>
                        <p className="text-foreground-muted max-w-3xl mx-auto">
                            To secure an internship or entry-level role where I can apply my ECE fundamentals and embedded systems knowledge to develop reliable and scalable engineering solutions.
                        </p>
                    </GlassmorphismCard>
                </motion.div>

                {/* Soft Skills Tags */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="mt-12"
                >
                    <motion.p
                        className="text-center text-sm text-foreground-muted mb-6 uppercase tracking-widest"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >💡 Soft Skills:</motion.p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {[
                            "Problem Solving",
                            "Team Collaboration",
                            "Technical Documentation",
                            "Time Management",
                            "Willingness to Learn"
                        ].map((skill) => (
                            <motion.span
                                key={skill}
                                whileHover={{ y: -2, scale: 1.05 }}
                                className="px-5 py-2.5 rounded-full text-sm bg-midnight-light/40 border border-glass-border text-foreground-muted hover:border-accent-cyan/50 hover:text-white transition-all cursor-default"
                            >
                                {skill}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

                {/* Decorative Elements */}
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-accent-cyan/5 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />
            </div>
        </section>
    );
}
