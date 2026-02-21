import { GraduationCap } from "lucide-react";

export const metadata = {
  title: "Education | Hamza",
  description: "Educational background and certifications.",
};

const educationHistory = [
  {
    degree: "B.S. in Computer Science",
    school: "University of Technology",
    period: "2015 - 2019",
    description: "Graduated with Honors. Specialized in Software Engineering and Human-Computer Interaction. Varsity competitive programming team member.",
  },
  {
    degree: "Full Stack Web Development Certification",
    school: "Code Academy",
    period: "2019",
    description: "Intensive 16-week bootcamp focusing on modern web technologies including React, Node.js, and complex state management.",
  }
];

export default function EducationPage() {
  return (
    <main className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-16">
        <div className="p-3 bg-[#00f5ff]/10 rounded-xl">
          <GraduationCap className="w-8 h-8 text-[#00f5ff]" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white">Education</h1>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {educationHistory.map((edu, idx) => (
          <div key={idx} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-[#00f5ff]/30 transition-colors flex flex-col md:flex-row gap-6">
            
            <div className="md:w-1/4 shrink-0">
              <span className="text-[#00f5ff] font-mono text-sm block mb-1">{edu.period}</span>
              <h4 className="text-lg text-gray-400 font-semibold">{edu.school}</h4>
            </div>

            <div className="md:w-3/4">
              <h3 className="text-2xl font-bold text-white mb-3">{edu.degree}</h3>
              <p className="text-gray-300 leading-relaxed">{edu.description}</p>
            </div>
            
          </div>
        ))}
      </div>
    </main>
  );
}
