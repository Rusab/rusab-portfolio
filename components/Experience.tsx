'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, Award, MapPin, Building2 } from 'lucide-react';

export default function Experience() {
    const experiences = [
        {
            company: 'Qatar University Machine Learning Group',
            role: 'Research Assistant',
            duration: '2022 - Present',
            location: 'Remote',
            type: 'professional'
        },
        {
            company: 'BiTechX LLC',
            role: 'Chief Admin Officer',
            duration: '2024 - Present',
            location: 'Dhaka, Bangladesh',
            type: 'professional'
        },
        {
            company: 'BiTechX LLC',
            role: 'Project Manager - Creative Team',
            duration: '2020 - 2024',
            location: 'Dhaka, Bangladesh',
            type: 'professional'
        },
        {
            company: 'FabLab DU',
            role: 'Undergraduate Research Assistant',
            duration: '2018 - 2019',
            location: 'Dhaka, Bangladesh',
            type: 'professional'
        }
    ];

    const education = [
        {
            institution: 'University of Dhaka',
            degree: 'Bachelors in Electrical and Electronic Engineering',
            duration: '2017 - 2022',
            location: 'Dhaka, Bangladesh',
            details: 'Major: Computer, Minor: Communication'
        },
        {
            institution: 'Notre Dame College',
            degree: 'Higher Secondary Certificate',
            duration: '2016',
            location: 'Dhaka, Bangladesh',
            details: ''
        },
        {
            institution: 'St. Joseph Higher Secondary School',
            degree: 'Secondary School Certificate',
            duration: '2014',
            location: 'Dhaka, Bangladesh',
            details: 'Achieved General Scholarship'
        }
    ];

    return (
        <section id="experience" className="py-20 bg-transparent relative z-10 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">New</span> JOURNEY
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg font-mono">
                        {'// EXPERIENCE & EDUCATION'}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Professional Experience Column */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <Briefcase className="w-6 h-6 text-blue-400" />
                            <h3 className="text-2xl font-bold text-white">Professional Experience</h3>
                        </div>

                        <div className="space-y-8">
                            {experiences.map((exp, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="holographic-card p-6 rounded-xl group relative border-l-2 border-l-blue-500/50"
                                >
                                    <div className="absolute -left-[3px] top-8 w-6 h-[2px] bg-blue-500/50 hidden md:block"></div>

                                    <h4 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                                        {exp.role}
                                    </h4>
                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-400">
                                        <span className="flex items-center gap-1">
                                            <Building2 className="w-4 h-4" />
                                            {exp.company}
                                        </span>
                                        <span className="flex items-center gap-1 text-blue-300">
                                            <Calendar className="w-4 h-4" />
                                            {exp.duration}
                                        </span>
                                    </div>

                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Education Column */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <GraduationCap className="w-6 h-6 text-purple-400" />
                            <h3 className="text-2xl font-bold text-white">Education</h3>
                        </div>

                        <div className="space-y-8">
                            {education.map((edu, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="holographic-card p-6 rounded-xl group relative border-l-2 border-l-purple-500/50"
                                >
                                    <h4 className="text-xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">
                                        {edu.institution}
                                    </h4>
                                    <div className="text-lg text-purple-200 mb-2">{edu.degree}</div>

                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-400 mb-4">
                                        <span className="flex items-center gap-1 text-purple-300">
                                            <Calendar className="w-4 h-4" />
                                            {edu.duration}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <MapPin className="w-4 h-4" />
                                            {edu.location}
                                        </span>
                                    </div>

                                    {edu.details && (
                                        <p className="text-gray-400 text-sm mt-2 flex items-center gap-2">
                                            <Award className="w-4 h-4 text-purple-400" />
                                            {edu.details}
                                        </p>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
