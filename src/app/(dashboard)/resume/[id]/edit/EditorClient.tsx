'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { useResumeStore, ResumeData } from '@/store/useResumeStore'
import { createClient } from '@/lib/supabase/client'
import ResumeForm from './ResumeForm'
import ResumePreview from './ResumePreview'
import CustomizePanel from './CustomizePanel'
import { Download, ChevronLeft, Loader2, Sparkles, Check, Settings2 } from 'lucide-react'
import Link from 'next/link'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export default function EditorClient({ initialData, metadata }: { 
  initialData: ResumeData, 
  metadata: { 
    id: string, 
    template_id: string, 
    accent_color: string, 
    font_family: string 
  } & Record<string, unknown> 
}) {
  const loadData = useResumeStore(state => state.loadData)
  const data = useResumeStore(state => state.data)
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved')
  const [isDownloading, setIsDownloading] = useState(false)

  const previewRef = useRef<HTMLDivElement>(null)

  // Initialize store exactly once
  useEffect(() => {
    loadData(initialData, metadata)
  }, [initialData, metadata, loadData])

  const saveToSupabase = useCallback(async (currentData: ResumeData) => {
    setSaveStatus('saving')
    const supabase = createClient()
    
    // Update data
    const { error: dataError } = await supabase
      .from('resume_data')
      .update({
        personal_info: currentData.personal_info,
        summary: currentData.summary,
        experience: currentData.experience,
        education: currentData.education,
        skills: currentData.skills,
        projects: currentData.projects,
        certifications: currentData.certifications,
        awards: currentData.awards,
        languages_spoken: currentData.languages_spoken,
        section_order: currentData.section_order,
        section_visibility: currentData.section_visibility
      })
      .eq('resume_id', metadata.id)

    if (dataError) {
      console.error('Auto-save error', dataError)
      setSaveStatus('unsaved')
    } else {
      setSaveStatus('saved')
    }
  }, [metadata.id])

  // Custom debounce hook for saving
  useEffect(() => {
    const handler = setTimeout(() => {
      // Avoid saving on initial load
      if (saveStatus !== 'saved') {
        saveToSupabase(data)
      }
    }, 2000)

    return () => clearTimeout(handler)
  }, [data, saveToSupabase, saveStatus])

  // Determine if there are unsaved changes
  useEffect(() => {
    const isInitial = JSON.stringify(data) === JSON.stringify(initialData) // deep compare
    if (!isInitial && saveStatus === 'saved') {
      setSaveStatus('unsaved')
    }
  }, [data, initialData, saveStatus])


  const downloadPDF = async () => {
    if (!previewRef.current) return
    setIsDownloading(true)
    
    try {
      const element = previewRef.current;
      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${data.personal_info.full_name || 'Resume'}_${new Date().toISOString().split('T')[0]}.pdf`);
      
    } catch (error) {
      console.error('PDF generation failed', error);
    } finally {
      setIsDownloading(false)
    }
  }

  const [activeTab, setActiveTab] = useState<'edit' | 'customize'>('edit')

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
      {/* Editor Toolbar */}
      <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-gray-200 shrink-0 shadow-sm z-10 w-full relative">
        <div className="flex items-center space-x-6">
          <Link href="/dashboard" className="flex items-center text-gray-500 hover:text-gray-900 transition-colors mr-2 border-r border-gray-200 pr-4">
            <ChevronLeft className="w-5 h-5 mr-1" />
            <span className="text-sm font-medium">Dashboard</span>
          </Link>
          <div className="flex items-center bg-gray-50 px-3 py-1.5 rounded-md border border-gray-100">
            {saveStatus === 'saving' && <><Loader2 className="w-4 h-4 mr-2 animate-spin text-blue-500" /><span className="text-sm font-medium text-gray-600">Saving...</span></>}
            {saveStatus === 'saved' && <><Check className="w-4 h-4 mr-2 text-green-500" /><span className="text-sm font-medium text-gray-600">Saved</span></>}
            {saveStatus === 'unsaved' && <><Settings2 className="w-4 h-4 mr-2 text-amber-500" /><span className="text-sm font-medium text-gray-600">Unsaved changes</span></>}
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="hidden md:flex items-center mr-4 pr-4 border-r border-gray-200">
            <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
            <span className="text-sm font-medium text-purple-700">AI Features Available</span>
          </div>
          <button
            onClick={downloadPDF}
            disabled={isDownloading}
            className="flex items-center bg-[var(--primary)] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-800 transition-all shadow-sm focus:ring-2 focus:ring-offset-2 focus:ring-[var(--primary)] hover:-translate-y-0.5"
          >
            {isDownloading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
            Download PDF
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left pane 1: Navigation Sidebar */}
        <div className="hidden lg:flex flex-col w-64 border-r border-gray-200 bg-white p-5 overflow-y-auto">
          
          <div className="mb-8">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Getting Started</h3>
            <Link href="/dashboard/profile" className="flex items-center py-2 px-3 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-colors">
              What is your Profile ?
            </Link>
          </div>

          <div className="mb-8">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Discover More</h3>
            <ul className="space-y-1">
              <li>
                <Link href="/templates" className="flex items-center py-2 px-3 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-colors">
                  Resume template downloads
                </Link>
              </li>
              <li>
                <Link href="/pdf-conversion" className="flex items-center py-2 px-3 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-colors">
                  Resume PDF conversion
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="flex items-center py-2 px-3 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-colors">
                  Digital portfolio creation tools
                </Link>
              </li>
            </ul>
          </div>
          
        </div>

        {/* Left pane 2: Form / Customization */}
        <div className="w-full lg:w-[35%] xl:w-[35%] border-r border-gray-200 bg-gray-50 flex flex-col h-full overflow-hidden">
          
          {/* Tabs */}
          <div className="flex px-4 pt-4 bg-white border-b border-gray-200 shrink-0">
            <button
              onClick={() => setActiveTab('edit')}
              className={`flex-1 py-3 text-sm font-bold border-b-2 transition-all ${activeTab === 'edit' ? 'border-[var(--primary)] text-[var(--primary)]' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              Edit Details
            </button>
            <button
              onClick={() => setActiveTab('customize')}
              className={`flex-1 py-3 text-sm font-bold border-b-2 transition-all ${activeTab === 'customize' ? 'border-[var(--primary)] text-[var(--primary)]' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              Customize Design
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
            {activeTab === 'edit' ? <ResumeForm /> : <CustomizePanel />}
          </div>
        </div>
        
        {/* Right pane: Preview */}
        <div className="hidden lg:flex flex-1 bg-gray-100 items-center justify-center overflow-y-auto py-8">
          <div className="w-full max-w-[210mm] mx-auto transition-transform px-4">
            {/* Aspect ratio container for A4 */}
            <div className="relative bg-white shadow-xl aspect-[1/1.414] overflow-hidden rounded-sm mx-auto" ref={previewRef}>
              <ResumePreview />
            </div>
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #CBD5E1;
          border-radius: 20px;
        }
      `}} />
    </div>
  )
}
