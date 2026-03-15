"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "Dr NSAM First Grade College, Nitte",
    role: "Computer Science Student",
    period: "2022 - Present",
    description:
      "Started my Bachelor's degree in Computer Science and learned the fundamentals of programming and computer science concepts."
  },
  {
    company: "Web Development Learning",
    role: "Frontend Developer (Learning Phase)",
    period: "2023",
    description:
      "Learned HTML, CSS, and JavaScript and built basic responsive websites and interactive web pages."
  },
  {
    company: "Programming Practice",
    role: "Programming Learner",
    period: "2023 - 2024",
    description:
      "Practiced programming using C, C++, and Java. Developed small programs to improve problem-solving skills."
  },
  {
    company: "Python Development",
    role: "Python Learner",
    period: "2024",
    description:
      "Started learning Python for automation and backend development. Built scripts and small projects."
  },
  {
    company: "Full Stack Development",
    role: "Aspiring Full Stack Developer",
    period: "2025 - Present",
    description:
      "Building web applications and projects while improving frontend and backend development skills."
  }
];

export default function Experience() {
    return (
        <section className="relative z-20 bg-[#0a0a0a] py-32 px-4 md:px-12 border-t border-white/5">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold mb-20 tracking-tighter text-white text-center"
                >
                    Career Timeline
                </motion.h2>

                <div className="relative border-l border-white/20 ml-4 md:ml-0 md:pl-0 space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" />

                            <div className="text-sm text-gray-500 font-mono mb-2 uppercase tracking-widest">{exp.period}</div>
                            <h3 className="text-3xl font-bold text-white mb-1">{exp.company}</h3>
                            <h4 className="text-xl text-gray-400 mb-4">{exp.role}</h4>
                            <p className="text-gray-300 leading-relaxed max-w-2xl">
                                {exp.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
