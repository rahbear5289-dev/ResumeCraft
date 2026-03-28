'use client'

import { useResumeStore } from '@/store/useResumeStore'
import { Check, Type, Layout, Palette } from 'lucide-react'

const TEMPLATES = [
  { id: 'tpl-001', name: 'Modern' },
  { id: 'tpl-002', name: 'Classic' },
  { id: 'tpl-003', name: 'Minimal' },
  { id: 'tpl-004', name: 'Creative' },
]

const COLORS = [
  { name: 'Blue', value: '#1E40AF' },
  { name: 'Indigo', value: '#4338ca' },
  { name: 'Purple', value: '#6d28d9' },
  { name: 'Red', value: '#b91c1c' },
  { name: 'Orange', value: '#c2410c' },
  { name: 'Green', value: '#15803d' },
  { name: 'Slate', value: '#334155' },
  { name: 'Black', value: '#0f172a' },
]

const FONTS = [
  { id: 'inter', name: 'Inter (Sans)' },
  { id: 'jetbrains', name: 'JetBrains Mono (Monospace)' },
  { id: 'serif', name: 'Merriweather (Serif)' }, // Normally we'd load this, fallback to serif
]

export default function CustomizePanel() {
  const data = useResumeStore(state => state.data)
  const templateId = useResumeStore(state => state.templateId)
  const accentColor = useResumeStore(state => state.accentColor)
  const fontFamily = useResumeStore(state => state.fontFamily)
  
  const setTemplateId = useResumeStore(state => state.setTemplateId)
  const setAccentColor = useResumeStore(state => state.setAccentColor)
  const setFontFamily = useResumeStore(state => state.setFontFamily)
  const updateSectionVisibility = useResumeStore(state => state.updateSectionVisibility)

  const sectionLabels: Record<keyof typeof data.section_visibility, string> = {
    summary: 'Career Objective',
    experience: 'Work Experience',
    education: 'Qualifications',
    skills: 'Skills',
    projects: 'Projects',
    certifications: 'Certifications',
    awards: 'Awards',
    languages_spoken: 'Languages Known'
  }

  return (
    <div className="space-y-8 animate-in fade-in">
      
      {/* Template & Colors */}
      <section>
        <div className="flex items-center mb-4">
          <Palette className="w-5 h-5 text-gray-500 mr-2" />
          <h2 className="text-xl font-bold text-gray-900 border-none pb-0">Template & Colors</h2>
        </div>
        
        <div className="space-y-6 bg-white p-5 border border-gray-200 rounded-lg shadow-sm">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Choose Template</label>
            <div className="grid grid-cols-2 gap-3">
              {TEMPLATES.map(tpl => (
                <button
                  key={tpl.id}
                  onClick={() => setTemplateId(tpl.id)}
                  className={`py-2 text-sm font-medium rounded-md border text-center transition-all ${
                    templateId === tpl.id 
                    ? 'border-[var(--primary)] bg-blue-50 text-[var(--primary)] ring-1 ring-[var(--primary)]' 
                    : 'border-gray-200 hover:border-blue-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {tpl.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Accent Color</label>
            <div className="flex flex-wrap gap-3">
              {COLORS.map(color => (
                <button
                  key={color.value}
                  onClick={() => setAccentColor(color.value)}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 shadow-sm border border-black/10"
                  style={{ backgroundColor: color.value }}
                  title={color.name}
                >
                  {accentColor === color.value && <Check className="w-5 h-5 text-white" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Text */}
      <section>
        <div className="flex items-center mb-4">
          <Type className="w-5 h-5 text-gray-500 mr-2" />
          <h2 className="text-xl font-bold text-gray-900 border-none pb-0">Text Options</h2>
        </div>
        
        <div className="bg-white p-5 border border-gray-200 rounded-lg shadow-sm">
          <label className="block text-sm font-semibold text-gray-700 mb-3">Typography / Font</label>
          <div className="space-y-3">
            {FONTS.map(font => (
              <button
                key={font.id}
                onClick={() => setFontFamily(font.id)}
                className={`w-full text-left px-4 py-3 text-sm font-medium rounded-md border transition-all ${
                  fontFamily === font.id 
                  ? 'border-[var(--primary)] bg-blue-50 text-[var(--primary)] ring-1 ring-[var(--primary)]' 
                  : 'border-gray-200 hover:border-blue-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {font.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Layout */}
      <section>
        <div className="flex items-center mb-4">
          <Layout className="w-5 h-5 text-gray-500 mr-2" />
          <h2 className="text-xl font-bold text-gray-900 border-none pb-0">Layout & Visibility</h2>
        </div>
        
        <div className="bg-white p-5 border border-gray-200 rounded-lg shadow-sm">
          <label className="block text-sm font-semibold text-gray-700 mb-3">Toggle Sections on PDF</label>
          <div className="space-y-3">
            {(Object.keys(data.section_visibility) as Array<keyof typeof data.section_visibility>).map(key => (
              <label key={key} className="flex items-center p-3 border border-gray-100 rounded-md hover:bg-gray-50 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={data.section_visibility[key]}
                  onChange={e => updateSectionVisibility(key, e.target.checked)}
                  className="w-4 h-4 text-[var(--primary)] border-gray-300 rounded focus:ring-[var(--primary)]"
                />
                <span className="ml-3 text-sm font-medium text-gray-700 select-none">
                  {sectionLabels[key] || key}
                </span>
              </label>
            ))}
          </div>
        </div>
      </section>
      
    </div>
  )
}
