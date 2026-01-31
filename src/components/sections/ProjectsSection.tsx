"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Cloud, Cpu } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/GlassmorphismCard";
import GlitchText from "@/components/ui/GlitchText";

const projects = [
    {
        title: "Weather Dashboard",
        description: "A modern, responsive weather dashboard built with Next.js 14, Tailwind CSS, and the OpenWeatherMap API. Features real-time weather data, 5-day forecasts, and a stunning dark mode UI with glassmorphism design.",
        image: "🌦️",
        tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "OpenWeatherMap API"],
        features: [
            "Smart city search with autocomplete",
            "Real-time weather with temperature toggle",
            "5-day forecast predictions",
            "Dynamic backgrounds based on weather",
            "Glassmorphism UI design"
        ],
        github: "https://github.com/meghasara2/weather-dashboard",
        live: null,
        gradient: "from-blue-500 to-cyan-500",
        icon: Cloud,
    },
    {
        title: "Smart Posture System for Scoliosis Patients",
        description: "An IoT-based smart posture monitoring system designed to help scoliosis patients maintain correct posture. Uses Arduino and sensors to detect posture deviations and provide real-time feedback.",
        image: "🩺",
        tech: ["Arduino", "IoT Sensors", "Embedded Systems", "Healthcare Tech"],
        features: [
            "Real-time posture monitoring",
            "Sensor-based deviation detection",
            "Alert system for incorrect posture",
            "Healthcare-focused IoT application",
            "Practical embedded systems project"
        ],
        github: null,
        live: null,
        gradient: "from-green-500 to-emerald-500",
        icon: Cpu,
    },
];

export function ProjectsSection() {
    return (
        <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-midnight-light/10 to-background" />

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
                        Portfolio
                    </span>
                    <h2 className="heading-lg text-foreground mb-4">
                        Featured <GlitchText speed={0.8} enableOnHover={true} className="text-gradient inline-block">Projects</GlitchText>
                    </h2>
                    <p className="body-lg text-foreground-muted max-w-2xl mx-auto">
                        Hands-on projects that demonstrate practical application of ECE concepts
                    </p>
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        viewport={{ once: false, amount: 0.2 }}
                        className="w-24 h-1 bg-gradient-to-r from-accent-cyan to-accent-blue mx-auto rounded-full mt-6"
                    />
                </motion.div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                            viewport={{ once: false, amount: 0.2 }}
                        >
                            <GlassmorphismCard className="h-full overflow-hidden group" glow>
                                {/* Project Header */}
                                <div className={`relative h-48 bg-gradient-to-br ${project.gradient} p-8 flex items-center justify-center`}>
                                    <motion.div
                                        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        className="text-8xl"
                                    >
                                        {project.image}
                                    </motion.div>

                                    {/* Overlay with icon */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 to-transparent" />
                                    <div className="absolute bottom-4 left-4">
                                        <div className="p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                                            <project.icon className="w-6 h-6 text-white" />
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="heading-sm text-foreground mb-3">{project.title}</h3>
                                    <p className="text-foreground-muted text-sm mb-4 leading-relaxed">
                                        {project.description}
                                    </p>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2 py-1 text-xs rounded-full bg-midnight/50 text-foreground-muted border border-glass-border"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Features */}
                                    <div className="mb-4">
                                        <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">
                                            Key Features
                                        </h4>
                                        <ul className="space-y-1">
                                            {project.features.slice(0, 3).map((feature, i) => (
                                                <li
                                                    key={i}
                                                    className="flex items-start gap-2 text-xs text-foreground-muted"
                                                >
                                                    <span className={`w-1 h-1 rounded-full bg-gradient-to-r ${project.gradient} mt-1.5 shrink-0`} />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Links */}
                                    <div className="flex gap-3 pt-4 border-t border-glass-border">
                                        {project.github && (
                                            <motion.a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-midnight/50 border border-glass-border text-foreground-muted hover:text-accent-cyan hover:border-accent-cyan/50 transition-all text-sm"
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                <Github className="w-4 h-4" />
                                                View Code
                                            </motion.a>
                                        )}
                                        {project.live && (
                                            <motion.a
                                                href={project.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-cyan/20 border border-accent-cyan/30 text-accent-cyan hover:bg-accent-cyan/30 transition-all text-sm"
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                                Live Demo
                                            </motion.a>
                                        )}
                                        {!project.github && !project.live && (
                                            <span className="text-xs text-foreground-dim italic">
                                                Academic Project
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </GlassmorphismCard>
                        </motion.div>
                    ))}
                </div>

                {/* More projects coming */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="mt-12 text-center"
                >
                    <GlassmorphismCard className="inline-block px-8 py-4">
                        <p className="text-foreground-muted">
                            🚀 More projects coming soon! Currently working on expanding my portfolio.
                        </p>
                    </GlassmorphismCard>
                </motion.div>
            </div>
        </section>
    );
}
