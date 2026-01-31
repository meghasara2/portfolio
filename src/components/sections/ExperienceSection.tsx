"use client";

import { motion } from "framer-motion";
import { Briefcase, Building2, Network } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/GlassmorphismCard";
import GlitchText from "@/components/ui/GlitchText";

const experiences = [
    {
        type: "internship",
        title: "Intern",
        company: "BSNL",
        subtitle: "Bharat Sanchar Nigam Limited",
        location: "India",
        period: "2024 (3 weeks)",
        description: "Gained practical exposure to telecommunications infrastructure and network operations at one of India's largest telecom operators.",
        skills: ["Telecommunications", "Network Infrastructure", "Industry Exposure", "Technical Learning"],
        highlights: [
            "Explored telecom infrastructure and network operations",
            "Gained hands-on experience with communication systems",
            "Understood real-world applications of ECE concepts",
            "Developed professional workplace skills",
        ],
        icon: Network,
        gradient: "from-blue-500 to-cyan-500",
    },
];

export function ExperienceSection() {
    return (
        <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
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
                        Experience
                    </span>
                    <h2 className="heading-lg text-foreground mb-4">
                        Industry <GlitchText speed={0.8} enableOnHover={true} className="text-gradient inline-block">Exposure</GlitchText>
                    </h2>
                    <p className="body-lg text-foreground-muted max-w-2xl mx-auto">
                        Building practical knowledge through real-world industry experience
                    </p>
                </motion.div>

                {/* Experience Cards */}
                <div className="max-w-3xl mx-auto">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                            viewport={{ once: false, amount: 0.2 }}
                        >
                            <GlassmorphismCard className="p-8 h-full" glow>
                                {/* Header */}
                                <div
                                    className="flex items-start gap-4 mb-6"
                                >
                                    <div className={`p-4 rounded-xl bg-gradient-to-br ${exp.gradient} shrink-0`}>
                                        <exp.icon className="w-8 h-8 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="px-2 py-0.5 text-xs rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                                                Internship
                                            </span>
                                            <span className="text-xs text-foreground-dim">{exp.period}</span>
                                        </div>
                                        <h3 className="heading-sm text-foreground">{exp.title}</h3>
                                        <div className="flex items-center gap-2 text-sm">
                                            <Building2 className="w-4 h-4 text-accent-cyan" />
                                            <span className="text-accent-cyan">{exp.company}</span>
                                        </div>
                                        <p className="text-xs text-foreground-muted mt-1">{exp.subtitle}</p>
                                    </div>
                                </div>

                                {/* Description */}
                                <p
                                    className="text-foreground-muted mb-6"
                                >
                                    {exp.description}
                                </p>

                                {/* Skills */}
                                <div
                                    className="flex flex-wrap gap-2 mb-6"
                                >
                                    {exp.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-3 py-1 text-xs rounded-full bg-midnight/50 text-foreground-muted border border-glass-border"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                {/* Highlights */}
                                <div className="space-y-2">
                                    <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                                        Key Learnings
                                    </h4>
                                    <ul className="space-y-2">
                                        {exp.highlights.map((highlight, i) => (
                                            <li
                                                key={i}
                                                className="flex items-start gap-2 text-sm text-foreground-muted"
                                            >
                                                <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.gradient} mt-1.5 shrink-0`} />
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </GlassmorphismCard>
                        </motion.div>
                    ))}
                </div>

                {/* Looking for more experience callout */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="mt-12 max-w-3xl mx-auto"
                >
                    <GlassmorphismCard className="p-6 text-center">
                        <p className="text-foreground-muted">
                            <span className="text-accent-cyan font-semibold">Open to Opportunities!</span> I&apos;m actively seeking internship and entry-level roles in embedded systems, IoT, or R&D.
                        </p>
                    </GlassmorphismCard>
                </motion.div>
            </div>
        </section >
    );
}
