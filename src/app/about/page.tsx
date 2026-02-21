import { User } from "lucide-react";

export const metadata = {
  title: "About | Hamza",
  description: "Learn more about Hamza, a Software Engineer.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-3 bg-[#00f5ff]/10 rounded-xl">
          <User className="w-8 h-8 text-[#00f5ff]" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white">About Me</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          <p>
            Hello! I&apos;m Hamza, a passionate software engineer with a strong focus on building scalable web applications and intuitive user interfaces. My journey in tech started with a deep curiosity about how things work on the web, leading me to dive headfirst into front-end and back-end ecosystems.
          </p>
          <p>
            I specialize in React, Next.js, Node.js, and TypeScript, crafting modern digital experiences that feel seamless and engaging. I believe in writing clean, maintainable code and building architectures that stand the test of time.
          </p>
          <p>
            When I&apos;m not coding, I enjoy exploring new technologies, contributing to open-source projects, and constantly learning to stay ahead in the ever-evolving tech landscape.
          </p>
        </div>
        
        {/* Placeholder for an Image or 3D element */}
        <div className="relative aspect-square md:aspect-[4/5] bg-[#0a0a0a] rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center group">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#00f5ff]/20 to-transparent opacity-50 transition-opacity group-hover:opacity-100" />
          <p className="text-gray-500 font-mono text-sm z-10">[Image Placeholder]</p>
        </div>
      </div>
    </main>
  );
}
