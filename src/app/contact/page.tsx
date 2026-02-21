import { Mail, MessageSquare, Send } from "lucide-react";

export const metadata = {
  title: "Contact | Hamza",
  description: "Get in touch with Hamza.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-3 bg-[#00f5ff]/10 rounded-xl">
          <MessageSquare className="w-8 h-8 text-[#00f5ff]" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white">Contact</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <p className="text-gray-300 text-lg leading-relaxed">
            I&apos;m currently open to new opportunities, collaborations, and freelance projects. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
          </p>
          
          <div className="flex items-center gap-4 text-gray-400">
            <div className="p-3 bg-white/5 rounded-full">
              <Mail className="w-6 h-6 text-[#00f5ff]" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Email</p>
              <a href="mailto:hello@example.com" className="text-white hover:text-[#00f5ff] transition-colors">hello@example.com</a>
            </div>
          </div>
        </div>

        <form className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Name</label>
            <input 
              type="text" 
              id="name" 
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#00f5ff]/50 transition-all"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">Email</label>
            <input 
              type="email" 
              id="email" 
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#00f5ff]/50 transition-all"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1">Message</label>
            <textarea 
              id="message" 
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#00f5ff]/50 transition-all"
              placeholder="Your message here..."
            />
          </div>
          <button 
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-[#00f5ff] text-black font-bold py-3 px-4 rounded-lg hover:bg-white transition-colors mt-4"
          >
            Send Message <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </main>
  );
}
