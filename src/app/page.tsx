import ParticleBackground from "@/components/ParticleBackground";
import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <ParticleBackground />

      <div className="z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 text-center">
        {/* Animated Hero Header */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white text-balance">
          Hi, I&apos;m <span className="text-[#00f5ff]">Hamza</span>
          <br className="hidden md:block" />
          <span className="text-3xl md:text-5xl text-gray-400 mt-4 block">
            Software Engineer & Developer
          </span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-10 text-balance">
          I build high-performance, aesthetically pleasing web applications and scalable solutions. Passionate about transforming ideas into elegant code.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/projects"
            className="group flex items-center gap-2 bg-[#00f5ff] text-black px-8 py-3 rounded-full font-semibold hover:bg-white transition-all duration-300 transform hover:scale-105"
          >
            View Projects
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#"
            className="flex items-center gap-2 bg-white/10 text-white backdrop-blur-sm border border-white/20 px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
          >
            Download Resume
            <Download className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Quick About Preview */}
      <div className="z-10 w-full max-w-5xl mx-auto px-4 mt-20 pb-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        <div className="bg-[#0a0a0a]/60 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:border-[#00f5ff]/50 transition-colors">
          <h3 className="text-xl font-bold text-white mb-3">Frontend Excellence</h3>
          <p className="text-gray-400">Crafting stunning, responsive, and dynamic user interfaces using Next.js, React, and Tailwind CSS.</p>
        </div>
        <div className="bg-[#0a0a0a]/60 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:border-[#00f5ff]/50 transition-colors">
          <h3 className="text-xl font-bold text-white mb-3">Backend Architecture</h3>
          <p className="text-gray-400">Building robust architectures and scalable APIs to power modern full-stack applications.</p>
        </div>
        <div className="bg-[#0a0a0a]/60 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:border-[#00f5ff]/50 transition-colors">
          <h3 className="text-xl font-bold text-white mb-3">Creative Solutions</h3>
          <p className="text-gray-400">Blending code with creativity to deliver unique user experiences through animations and 3D web elements.</p>
        </div>
      </div>
    </main>
  );
}
