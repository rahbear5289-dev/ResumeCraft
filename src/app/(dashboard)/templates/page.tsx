import Link from 'next/link'
import { FileText, Download, Star, ChevronLeft } from 'lucide-react'

export const metadata = {
  title: 'Resume Templates | ResumeCraft',
  description: 'Download premium resume templates.',
}

const TEMPLATES = [
  { id: 1, name: 'Modern Professional', category: 'Premium', downloads: '12k+', rating: 4.9, color: 'bg-blue-500' },
  { id: 2, name: 'Creative Designer', category: 'Premium', downloads: '8k+', rating: 4.8, color: 'bg-purple-500' },
  { id: 3, name: 'Executive Classic', category: 'Free', downloads: '25k+', rating: 4.7, color: 'bg-slate-800' },
  { id: 4, name: 'Tech Minimalist', category: 'Pro', downloads: '15k+', rating: 4.9, color: 'bg-emerald-500' },
  { id: 5, name: 'Startup Hustler', category: 'Free', downloads: '9k+', rating: 4.6, color: 'bg-amber-500' },
  { id: 6, name: 'Academic Researcher', category: 'Premium', downloads: '4k+', rating: 4.8, color: 'bg-indigo-600' },
]

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center">
             <Link href="/dashboard" className="text-gray-500 hover:text-gray-900 transition flex items-center mr-4 pr-4 border-r border-gray-200">
               <ChevronLeft className="w-5 h-5 mr-1" /> Back to Dashboard
             </Link>
             <h1 className="text-xl font-bold text-gray-900 flex items-center">
               <FileText className="w-6 h-6 mr-2 text-[var(--primary)]" />
               Template Gallery
             </h1>
          </div>
          <button className="bg-[var(--primary)] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-800 transition-all shadow-sm">
            Unlock Premium
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-[#1E40AF]/10 to-transparent py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            Professionally Designed <span className="text-[var(--primary)]">Templates</span>
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Stand out from the crowd. Download our ATS-friendly templates directly as PDF/Word, or use them right inside the ResumeCraft Editor.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">All Templates</h3>
          <div className="flex space-x-2">
            <select className="border border-gray-300 rounded-md py-2 px-3 text-sm focus:ring-[var(--primary)] focus:border-[var(--primary)]">
              <option>All Categories</option>
              <option>Free</option>
              <option>Premium</option>
              <option>Pro</option>
            </select>
            <select className="border border-gray-300 rounded-md py-2 px-3 text-sm focus:ring-[var(--primary)] focus:border-[var(--primary)]">
              <option>Popularity</option>
              <option>Newest</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEMPLATES.map(tpl => (
            <div key={tpl.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow group flex flex-col">
              {/* Preview Block */}
              <div className={`h-64 ${tpl.color} relative p-6 flex items-center justify-center overflow-hidden`}>
                <div className="w-[80%] h-[120%] bg-white/90 shadow-2xl rounded-sm absolute -bottom-10 rotate-2 group-hover:rotate-0 transition-transform duration-300 p-4">
                  <div className="w-1/3 h-2 bg-gray-300 rounded mb-4"></div>
                  <div className="w-full h-1 bg-gray-200 rounded mb-2"></div>
                  <div className="w-5/6 h-1 bg-gray-200 rounded mb-6"></div>
                  <div className="w-1/2 h-2 bg-gray-300 rounded mb-3"></div>
                  <div className="space-y-1.5">
                    <div className="w-full h-1 bg-gray-200 rounded"></div>
                    <div className="w-full h-1 bg-gray-200 rounded"></div>
                    <div className="w-3/4 h-1 bg-gray-200 rounded"></div>
                  </div>
                </div>
                {/* Category Badge */}
                <span className={`absolute top-4 right-4 px-3 py-1 text-xs font-bold rounded-full ${
                  tpl.category === 'Free' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {tpl.category}
                </span>
              </div>

              {/* Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{tpl.name}</h4>
                  <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                    <span className="flex items-center"><Download className="w-4 h-4 mr-1 text-gray-400" /> {tpl.downloads}</span>
                    <span className="flex items-center"><Star className="w-4 h-4 mr-1 text-yellow-400 fill-yellow-400" /> {tpl.rating}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <button className="flex items-center justify-center w-full py-2.5 px-4 bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium text-sm rounded-lg transition-colors">
                    Preview
                  </button>
                  <button className="flex items-center justify-center w-full py-2.5 px-4 bg-[var(--primary)] text-white hover:bg-blue-800 font-medium text-sm rounded-lg transition-colors shadow-sm">
                    Use Template
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
