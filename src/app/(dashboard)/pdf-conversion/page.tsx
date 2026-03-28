import Link from 'next/link'
import { FileType, UploadCloud, FileCheck, ArrowRight, ChevronLeft, LockKeyhole, FileText } from 'lucide-react'

export const metadata = {
  title: 'PDF Conversion Tools | ResumeCraft',
}

export default function PDFConversionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 pb-20">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-10 px-4 sm:px-6 lg:px-8 h-16 flex items-center">
        <Link href="/dashboard" className="text-gray-500 hover:text-gray-900 transition flex items-center mr-4 pr-4 border-r border-gray-200">
           <ChevronLeft className="w-5 h-5 mr-1" /> Back to Dashboard
        </Link>
        <h1 className="text-xl font-bold text-gray-900 flex items-center">
           <FileType className="w-6 h-6 mr-2 text-indigo-600" />
           PDF Conversion Suite
        </h1>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 tracking-tight sm:text-5xl mb-6">
            Convert your Resume <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Instantly & Securely</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Need to upload a PDF but only have a Word document? Our enterprise-grade conversion tool processes your files locally and securely.
          </p>
        </div>

        {/* Upload Tool Area */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 max-w-3xl mx-auto">
          
          <div className="p-10 border-b border-gray-100">
            <div className="border-2 border-dashed border-indigo-200 rounded-2xl bg-indigo-50/50 p-12 text-center hover:bg-indigo-50 transition-colors cursor-pointer group">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
                 <UploadCloud className="w-8 h-8 text-indigo-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Drag & Drop your file here</h3>
              <p className="text-sm text-gray-500 mb-6">Supports .DOCX, .TXT, .PNG, .JPG (Max 10MB)</p>
              
              <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-medium shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all">
                Select File to Convert
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 bg-gray-50">
             <div className="p-6 text-center">
                <LockKeyhole className="w-6 h-6 mx-auto mb-3 text-gray-400" />
                <h4 className="font-semibold text-gray-900 text-sm mb-1">100% Secure</h4>
                <p className="text-xs text-gray-500">Files are processed instantly and never stored on our servers.</p>
             </div>
             <div className="p-6 text-center">
                <FileCheck className="w-6 h-6 mx-auto mb-3 text-gray-400" />
                <h4 className="font-semibold text-gray-900 text-sm mb-1">ATS Optimized</h4>
                <p className="text-xs text-gray-500">Generated PDFs are text-readable for Applicant Tracking Systems.</p>
             </div>
             <div className="p-6 text-center">
                <FileText className="w-6 h-6 mx-auto mb-3 text-gray-400" />
                <h4 className="font-semibold text-gray-900 text-sm mb-1">High Fidelity</h4>
                <p className="text-xs text-gray-500">Maintains exact original styling, fonts, and layout structures.</p>
             </div>
          </div>
        </div>

        {/* Available Conversions */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-10">Popular Conversions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Word to PDF', 'Image to PDF', 'TXT to PDF'].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer">
                <span className="font-semibold text-gray-800">{item}</span>
                <ArrowRight className="w-5 h-5 text-indigo-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
