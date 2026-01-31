"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Instagram, Send } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/GlassmorphismCard";
import GlitchText from "@/components/ui/GlitchText";
import { MagneticButton } from "@/components/ui/MagneticButton";

const socialLinks = [
    {
        name: "GitHub",
        url: "https://github.com/meghasara2",
        icon: Github,
        color: "hover:text-white hover:border-white/50",
    },
    {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/megha-sara-baiju-8995132a8",
        icon: Linkedin,
        color: "hover:text-blue-400 hover:border-blue-400/50",
    },
    {
        name: "Instagram",
        url: "https://instagram.com/itzjustmegha",
        icon: Instagram,
        color: "hover:text-pink-400 hover:border-pink-400/50",
    },
];

export function ContactSection() {
    return (
        <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-midnight-light/10 to-background" />

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="text-center mb-16"
                >
                    <span className="text-accent-cyan text-sm uppercase tracking-widest mb-4 block">
                        Get In Touch
                    </span>
                    <h2 className="heading-lg text-foreground mb-4">
                        Let&apos;s <GlitchText speed={0.8} enableOnHover={true} className="text-gradient inline-block">Connect</GlitchText>
                    </h2>
                    <p className="body-lg text-foreground-muted max-w-2xl mx-auto">
                        I&apos;m always open to discussing opportunities, collaborations, or just having a chat about tech!
                    </p>
                </motion.div>

                {/* Contact Card */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                    viewport={{ once: false, amount: 0.2 }}
                >
                    <GlassmorphismCard className="p-8" glow>
                        <div className="text-center">
                            {/* Email Section */}
                            <div className="mb-8">
                                <div className="inline-flex items-center justify-center p-4 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 mb-4">
                                    <Mail className="w-8 h-8 text-accent-cyan" />
                                </div>
                                <h3 className="heading-sm text-foreground mb-2">Email Me</h3>
                                <a
                                    href="mailto:meghasara2006@gmail.com"
                                    className="text-accent-cyan hover:text-accent-blue transition-colors text-lg"
                                >
                                    meghasara2006@gmail.com
                                </a>
                            </div>

                            {/* CTA Button */}
                            <div className="mb-8">
                                <MagneticButton
                                    href="mailto:meghasara2006@gmail.com"
                                    variant="primary"
                                    size="lg"
                                >
                                    <Send className="w-5 h-5" />
                                    Send an Email
                                </MagneticButton>
                            </div>

                            {/* Divider */}
                            <div className="flex items-center gap-4 mb-8">
                                <div className="flex-1 h-px bg-glass-border" />
                                <span className="text-foreground-muted text-sm">or connect on</span>
                                <div className="flex-1 h-px bg-glass-border" />
                            </div>

                            {/* Social Links */}
                            <div className="flex justify-center gap-4">
                                {socialLinks.map((social, index) => (
                                    <motion.a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        viewport={{ once: false, amount: 0.2 }}
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`p-4 rounded-xl bg-midnight/50 border border-glass-border text-foreground-muted transition-all ${social.color}`}
                                    >
                                        <social.icon className="w-6 h-6" />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </GlassmorphismCard>
                </motion.div>

                {/* Quick Info */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4"
                >
                    {[
                        { label: "Location", value: "Chennai, India" },
                        { label: "Status", value: "Open to Opportunities" },
                        { label: "Response", value: "Within 24 hours" },
                    ].map((info) => (
                        <GlassmorphismCard key={info.label} className="p-4 text-center">
                            <p className="text-xs text-foreground-muted uppercase tracking-wider mb-1">{info.label}</p>
                            <p className="text-sm text-foreground font-medium">{info.value}</p>
                        </GlassmorphismCard>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
