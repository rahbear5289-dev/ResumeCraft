import Link from 'next/link'
import { LayoutDashboard, MonitorSmartphone, Code2, Rocket, ChevronLeft, Presentation } from 'lucide-react'

export const metadata = {
  title: 'Digital Portfolio | ResumeCraft',
}

export default function PortfolioToolsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden pb-20">
      
      {/* Dark Theme Header */}
      <div className="border-b border-white/10 px-4 sm:px-6 lg:px-8 h-16 flex items-center sticky top-0 bg-[#0A0A0A]/80 backdrop-blur-xl z-50">
        <Link href="/dashboard" className="text-gray-400 hover:text-white transition flex items-center mr-4 pr-4 border-r border-white/10">
           <ChevronLeft className="w-5 h-5 mr-1" /> Back to Dashboard
        </Link>
        <h1 className="text-xl font-bold flex items-center tracking-wide">
           <LayoutDashboard className="w-6 h-6 mr-2 text-purple-400" />
           ResumeCraft <span className="text-purple-400 ml-1">PORTFOLIOS</span>
        </h1>
      </div>

      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        {/* Background Gradients */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000"></div>
        
        <div className="relative text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-sm font-medium mb-8 border border-purple-500/20">
            <span className="flex h-2 w-2 rounded-full bg-purple-500 mr-2"></span> Beta Access Available
          </div>
          
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter mb-8 leading-tight">
            Take your career <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">Beyond the PDF.</span>
          </h2>
          
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Generate a stunning, mobile-responsive static website from your underlying resume data in exactly one click. Host it anywhere.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard" className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center shadow-[0_0_40px_rgba(255,255,255,0.2)]">
              <Rocket className="w-5 h-5 mr-2" />
              Generate My Portfolio
            </Link>
            <Link href="/templates" className="bg-white/5 text-white border border-white/10 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors flex items-center">
              <Presentation className="w-5 h-5 mr-2" />
              View Templates
            </Link>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all">
            <div className="bg-purple-500/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/20">
              <MonitorSmartphone className="w-7 h-7 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Fully Responsive</h3>
            <p className="text-gray-400 leading-relaxed">Your portfolio will look immaculate on desktops, tablets, and smartphones out of the box. No CSS skills required.</p>
          </div>
          
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all">
            <div className="bg-blue-500/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20">
              <Code2 className="w-7 h-7 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Export to HTML/React</h3>
            <p className="text-gray-400 leading-relaxed">Want to host it yourself? Export the raw source code. We support vanilla HTML/CSS and Next.js React templates.</p>
          </div>
          
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)] transition-all">
            <div className="bg-pink-500/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border border-pink-500/20">
              <LayoutDashboard className="w-7 h-7 text-pink-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Visual Editor</h3>
            <p className="text-gray-400 leading-relaxed">Rearrange sections instantly with our drag-and-drop editor. Include interactive project galleries and code snippets.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} ResumeCraft. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
            <Link href="/templates" className="hover:text-white transition-colors">Templates</Link>
            <Link href="/resume/new" className="hover:text-white transition-colors">New Resume</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
