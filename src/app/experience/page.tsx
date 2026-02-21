import { Briefcase } from "lucide-react";

export const metadata = {
  title: "Experience | Hamza",
  description: "Professional work experience.",
};

const experiences = [
  {
    role: "Senior Software Engineer",
    company: "Tech Solutions Inc.",
    period: "2023 - Present",
    description: "Leading the front-end development team to rebuild the core enterprise application using Next.js and React. Improved performance metrics by 40% and established new coding standards.",
  },
  {
    role: "Full Stack Developer",
    company: "StartUp Innovate",
    period: "2021 - 2023",
    description: "Developed and maintained several full-stack applications utilizing Node.js, Express, React, and MongoDB. Integrated various third-party APIs and Payment gateways.",
  },
  {
    role: "Junior Web Developer",
    company: "Creative Agency X",
    period: "2019 - 2021",
    description: "Built responsive marketing websites and internal tools. Collaborated seamlessly with designers to implement pixel-perfect user interfaces.",
  }
];

export default function ExperiencePage() {
  return (
    <main className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-16">
        <div className="p-3 bg-[#00f5ff]/10 rounded-xl">
          <Briefcase className="w-8 h-8 text-[#00f5ff]" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white">Experience</h1>
      </div>

      <div className="relative border-l-2 border-white/10 pl-8 ml-4 md:ml-0 space-y-12">
        {experiences.map((exp, idx) => (
          <div key={idx} className="relative">
            {/* Timeline Dot */}
            <div className="absolute -left-[41px] top-2 w-5 h-5 rounded-full bg-[#0a0a0a] border-2 border-[#00f5ff]" />
            
            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-[#00f5ff]/30 transition-colors">
              <span className="text-[#00f5ff] font-mono text-sm mb-2 block">{exp.period}</span>
              <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
              <h4 className="text-lg text-gray-400 mb-4">{exp.company}</h4>
              <p className="text-gray-300 leading-relaxed">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
