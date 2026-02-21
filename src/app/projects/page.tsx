import { Terminal, Github, ExternalLink } from "lucide-react";

export const metadata = {
  title: "Projects | Hamza",
  description: "A showcase of my recent coding projects.",
};

const projects = [
  {
    title: "VibeMatch App",
    description: "An AI-powered recommendation engine application deployed on Hugging Face using Gradio and FastAPI.",
    tech: ["Python", "FastAPI", "Docker", "Gradio"],
    link: "#",
    github: "#"
  },
  {
    title: "CryptoPulse",
    description: "A real-time cryptocurrency streaming pipeline featuring Redis integration for trade metrics visualization.",
    tech: ["Kafka", "Redis", "Python", "Data Engineering"],
    link: "#",
    github: "#"
  },
  {
    title: "Health Tracker PWA",
    description: "A comprehensive progressive web app to track sleep, exercise, nutrition, and mental health integrated with Supabase.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    link: "#",
    github: "#"
  },
  {
    title: "Minesweeper Clone",
    description: "A functional clone of the classic Minesweeper (Démineur) demonstrating clean architecture and design patterns.",
    tech: ["Java", "OOP", "Design Patterns", "JavaFX"],
    link: "#",
    github: "#"
  }
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-3 bg-[#00f5ff]/10 rounded-xl">
          <Terminal className="w-8 h-8 text-[#00f5ff]" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white">Projects</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <div key={idx} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-[#00f5ff]/50 transition-colors group">
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#00f5ff] transition-colors">{project.title}</h3>
            <p className="text-gray-400 mb-6">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map(t => (
                <span key={t} className="px-3 py-1 bg-white/5 text-gray-300 rounded-full text-xs font-medium border border-white/5">
                  {t}
                </span>
              ))}
            </div>
            
            <div className="flex items-center gap-4 border-t border-white/10 pt-4">
              <a href={project.github} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                <Github className="w-4 h-4" /> Code
              </a>
              <a href={project.link} className="flex items-center gap-2 text-sm text-[#00f5ff] hover:text-white transition-colors">
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
