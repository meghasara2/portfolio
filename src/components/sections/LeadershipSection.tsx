"use client";

import { motion } from "framer-motion";
import { Users, Radio, Calendar, Building2 } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/GlassmorphismCard";
import GlitchText from "@/components/ui/GlitchText";

const leadershipRoles = [
    {
        title: "IEEE MTTS Student Chapter Secretary",
        organization: "IEEE Microwave Theory and Technology Society",
        period: "2026 - Present",
        description: "Serving as Secretary for the IEEE MTTS Student Chapter, coordinating events and managing communications for the chapter's activities.",
        responsibilities: [
            "Organizing technical events and workshops",
            "Managing chapter communications",
            "Coordinating with IEEE members",
            "Promoting microwave and RF technology awareness"
        ],
        icon: Radio,
        gradient: "from-blue-500 to-indigo-500",
        current: true,
    },
    {
        title: "Class Representative",
        organization: "SRM Institute of Science and Technology",
        period: "2024 - 2025",
        description: "Led a class of 60 students, serving as the primary liaison between students and faculty, ensuring smooth communication and coordination.",
        responsibilities: [
            "Representing 60 students to faculty",
            "Coordinating academic schedules",
            "Facilitating student-teacher communication",
            "Organizing class activities and events"
        ],
        icon: Users,
        gradient: "from-cyan-500 to-teal-500",
        current: false,
    },
];

export function LeadershipSection() {
    return (
        <section id="leadership" className="relative py-24 md:py-32 overflow-hidden">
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
                        Leadership
                    </span>
                    <h2 className="heading-lg text-foreground mb-4">
                        Roles & <GlitchText speed={0.8} enableOnHover={true} className="text-gradient inline-block">Responsibilities</GlitchText>
                    </h2>
                    <p className="body-lg text-foreground-muted max-w-2xl mx-auto">
                        Taking initiative and leading teams in academic and professional settings
                    </p>
                </motion.div>

                {/* Leadership Cards */}
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {leadershipRoles.map((role, index) => (
                        <motion.div
                            key={role.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                            viewport={{ once: false, amount: 0.2 }}
                        >
                            <GlassmorphismCard className="p-8 h-full" glow>
                                {/* Header */}
                                <div className="flex items-start gap-4 mb-6">
                                    <div className={`p-4 rounded-xl bg-gradient-to-br ${role.gradient} shrink-0`}>
                                        <role.icon className="w-8 h-8 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            {role.current && (
                                                <span className="px-2 py-0.5 text-xs rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
                                                    Current
                                                </span>
                                            )}
                                            <span className="text-xs text-foreground-dim flex items-center gap-1">
                                                <Calendar className="w-3 h-3" />
                                                {role.period}
                                            </span>
                                        </div>
                                        <h3 className="heading-sm text-foreground">{role.title}</h3>
                                        <div className="flex items-center gap-2 text-sm mt-1">
                                            <Building2 className="w-4 h-4 text-accent-cyan" />
                                            <span className="text-accent-cyan text-xs">{role.organization}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="text-foreground-muted mb-6 text-sm">
                                    {role.description}
                                </p>

                                {/* Responsibilities */}
                                <div className="space-y-2">
                                    <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                                        Key Responsibilities
                                    </h4>
                                    <ul className="space-y-2">
                                        {role.responsibilities.map((responsibility, i) => (
                                            <li
                                                key={i}
                                                className="flex items-start gap-2 text-sm text-foreground-muted"
                                            >
                                                <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${role.gradient} mt-1.5 shrink-0`} />
                                                {responsibility}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </GlassmorphismCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
