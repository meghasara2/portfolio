"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/GlassmorphismCard";
import GlitchText from "@/components/ui/GlitchText";

const certifications = [
    {
        title: "Programming with C & C++",
        provider: "Internshala",
        description: "Comprehensive course covering C and C++ programming fundamentals, data structures, and object-oriented programming concepts.",
        gradient: "from-blue-500 to-cyan-500",
    },
    {
        title: "Python for Data Science",
        provider: "NPTEL",
        description: "In-depth course on Python programming for data science applications, including libraries like NumPy and data analysis techniques.",
        gradient: "from-green-500 to-emerald-500",
    },
    {
        title: "SQL for Data Analytics",
        provider: "Internshala",
        description: "Course covering SQL fundamentals, database querying, and data analytics using relational databases.",
        gradient: "from-purple-500 to-indigo-500",
    },
];

export function CertificationsSection() {
    return (
        <section id="certifications" className="relative py-24 md:py-32 overflow-hidden">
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
                        Certifications
                    </span>
                    <h2 className="heading-lg text-foreground mb-4">
                        Professional <GlitchText speed={0.8} enableOnHover={true} className="text-gradient inline-block">Credentials</GlitchText>
                    </h2>
                    <p className="body-lg text-foreground-muted max-w-2xl mx-auto">
                        Continuous learning through industry-recognized certifications
                    </p>
                </motion.div>

                {/* Certifications Grid */}
                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={cert.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                            viewport={{ once: false, amount: 0.2 }}
                        >
                            <GlassmorphismCard className="p-6 h-full hover:border-accent-cyan/50 transition-colors group">
                                {/* Icon */}
                                <div className={`p-3 rounded-xl bg-gradient-to-br ${cert.gradient} w-fit mb-4 group-hover:scale-110 transition-transform`}>
                                    <Award className="w-6 h-6 text-white" />
                                </div>

                                {/* Content */}
                                <h3 className="heading-sm text-foreground mb-2">{cert.title}</h3>
                                <p className="text-accent-cyan text-sm mb-3">{cert.provider}</p>
                                <p className="text-foreground-muted text-sm leading-relaxed">
                                    {cert.description}
                                </p>
                            </GlassmorphismCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
