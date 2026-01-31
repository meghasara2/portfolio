"use client";

import { motion } from "framer-motion";
import { Cpu, Wifi, Brain, Bot, Layers } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/GlassmorphismCard";
import GlitchText from "@/components/ui/GlitchText";

const interests = [
    {
        title: "Embedded Systems & Firmware",
        description: "Developing hardware-software solutions with microcontrollers and real-time systems",
        icon: Cpu,
        gradient: "from-blue-500 to-cyan-500",
    },
    {
        title: "Internet of Things (IoT)",
        description: "Building connected devices and sensor-based smart systems",
        icon: Wifi,
        gradient: "from-green-500 to-emerald-500",
    },
    {
        title: "Edge AI & Computer Vision",
        description: "Implementing AI models on edge devices for real-time processing",
        icon: Brain,
        gradient: "from-purple-500 to-indigo-500",
    },
    {
        title: "Robotics & Automation",
        description: "Exploring autonomous systems and automated control solutions",
        icon: Bot,
        gradient: "from-orange-500 to-red-500",
    },
    {
        title: "Semiconductor Industry (VLSI)",
        description: "Understanding chip design fundamentals and VLSI concepts",
        icon: Layers,
        gradient: "from-pink-500 to-rose-500",
    },
];

export function InterestsSection() {
    return (
        <section id="interests" className="relative py-24 md:py-32 overflow-hidden">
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
                        Areas of Interest
                    </span>
                    <h2 className="heading-lg text-foreground mb-4">
                        What <GlitchText speed={0.8} enableOnHover={true} className="text-gradient inline-block">Excites Me</GlitchText>
                    </h2>
                    <p className="body-lg text-foreground-muted max-w-2xl mx-auto">
                        Passionate about these technology domains and eager to explore more
                    </p>
                </motion.div>

                {/* Interests Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {interests.map((interest, index) => (
                        <motion.div
                            key={interest.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                            viewport={{ once: false, amount: 0.2 }}
                            className={index === 4 ? "md:col-span-2 lg:col-span-1" : ""}
                        >
                            <GlassmorphismCard className="p-6 h-full hover:border-accent-cyan/50 transition-colors group">
                                <div className="flex flex-col h-full">
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${interest.gradient} w-fit mb-4 group-hover:scale-110 transition-transform`}>
                                        <interest.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <h4 className="heading-sm text-foreground mb-2">{interest.title}</h4>
                                    <p className="text-sm text-foreground-muted leading-relaxed">{interest.description}</p>
                                </div>
                            </GlassmorphismCard>
                        </motion.div>
                    ))}
                </div>

                {/* Quote */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="mt-12 max-w-3xl mx-auto"
                >
                    <GlassmorphismCard className="p-8 text-center">
                        <p className="text-foreground italic text-lg">
                            &quot;I believe in converting theoretical knowledge into practical solutions that make a real impact.&quot;
                        </p>
                        <p className="text-sm text-accent-cyan mt-4">— My Philosophy</p>
                    </GlassmorphismCard>
                </motion.div>
            </div>
        </section>
    );
}
