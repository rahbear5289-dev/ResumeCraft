'use client'

import { useResumeStore } from '@/store/useResumeStore'
import Image from 'next/image'
import { Mail, Phone, MapPin, Globe } from 'lucide-react'

export default function ResumePreview() {
  const data = useResumeStore(state => state.data)
  
  return (
    <div className="w-full h-full bg-white p-10 flex flex-col font-sans select-none" style={{ fontFamily: 'var(--font-inter)' }}>
      
      {/* Header */}
      <div className="border-b-[3px] border-[#1E40AF] pb-6 mb-6 flex justify-between items-start">
        <div className="flex-1">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight uppercase">
            {data.personal_info.full_name || 'JOHN DOE'}
          </h1>
          <div className="text-xl font-medium text-[#1E40AF] mt-1 mb-4 uppercase tracking-wider">
             {/* Note: Can map a separate job title field if added, showing generic for now */}
             Curriculum Vitae
          </div>
          
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-600 font-medium">
            {data.personal_info.email && (
              <div className="flex items-center">
                <Mail className="w-3.5 h-3.5 mr-1.5 text-[#1E40AF]" />
                {data.personal_info.email}
              </div>
            )}
            {data.personal_info.phone && (
              <div className="flex items-center">
                <Phone className="w-3.5 h-3.5 mr-1.5 text-[#1E40AF]" />
                {data.personal_info.phone}
              </div>
            )}
            {data.personal_info.address && (
              <div className="flex items-center">
                <MapPin className="w-3.5 h-3.5 mr-1.5 text-[#1E40AF]" />
                {data.personal_info.address}
              </div>
            )}
            {data.personal_info.linkedin_url && (
              <div className="flex items-center">
                <Globe className="w-3.5 h-3.5 mr-1.5 text-[#1E40AF]" />
                {data.personal_info.linkedin_url.replace(/(^\w+:|^)\/\//, '')}
              </div>
            )}
          </div>
        </div>

        {/* Profile Photo */}
        {data.personal_info.photo_url && (
          <div className="w-24 h-28 ml-6 shrink-0 border border-gray-300 shadow-sm bg-gray-100 overflow-hidden relative">
            <Image 
              src={data.personal_info.photo_url} 
              alt="Profile" 
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        )}
      </div>

      <div className="flex-1 flex gap-8">
        
        {/* Main Content Column (Left) */}
        <div className="w-[60%] pr-2">
          
          {/* Career Objective / Summary */}
          {data.summary && data.section_visibility.summary && (
            <div className="mb-6">
              <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b border-gray-300 pb-1 mb-3">
                Career Objective
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed text-justify">
                {data.summary}
              </p>
            </div>
          )}

          {/* Education / Qualifications */}
          {data.education && data.education.length > 0 && data.section_visibility.education && (
            <div className="mb-6">
              <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b border-gray-300 pb-1 mb-4">
                Qualifications
              </h2>
              <div className="space-y-4">
                {data.education.map(edu => (
                  <div key={edu.id} className="text-sm">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <div className="font-bold text-gray-900">{edu.degree || 'Degree'}</div>
                      <div className="text-xs font-semibold text-[#1E40AF] px-2 py-0.5 bg-blue-50 rounded">
                        {edu.start_year} {edu.start_year && edu.end_year ? '–' : ''} {edu.end_year}
                      </div>
                    </div>
                    <div className="font-semibold text-gray-700">{edu.institution || 'Institution Name'}</div>
                    {edu.gpa && <div className="text-gray-600 mt-1">Percentage/Score: {edu.gpa}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Work Experience */}
          {data.experience && data.experience.length > 0 && data.section_visibility.experience && (
            <div className="mb-6">
              <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b border-gray-300 pb-1 mb-4">
                Work Experience
              </h2>
              
              <div className="space-y-5">
                {data.experience.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-0.5">
                      <h3 className="text-base font-bold text-gray-900 leading-tight">{exp.title || 'Position Title'}</h3>
                      <div className="text-xs font-semibold text-[#1E40AF] px-2 py-0.5 bg-blue-50 rounded whitespace-nowrap">
                        {exp.start_date || 'Start'} – {exp.is_current ? 'Present' : (exp.end_date || 'End')}
                      </div>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                       <div className="text-sm font-bold text-gray-600">{exp.company || 'Company Name'}</div>
                       {exp.location && <div className="text-xs text-gray-500 italic flex items-center"><MapPin className="w-3 h-3 mr-1"/>{exp.location}</div>}
                    </div>
                    
                    {exp.description && (
                      <div className="text-sm text-gray-700 leading-relaxed pl-3 border-l-[3px] border-gray-200 py-1">
                        {exp.description.split('\n').map((line, i) => (
                           <p key={i} className="mb-1 last:mb-0 relative text-justify pr-2">
                              {line.trim().startsWith('•') ? line.trim() : `• ${line.trim()}`}
                           </p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Column (Right) */}
        <div className="w-[40%]">
          
          {/* Skills */}
          {data.skills?.technical && data.skills.technical.length > 0 && data.section_visibility.skills && (
             <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b border-gray-300 pb-1 mb-4">
                  Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {data.skills.technical.map((skill, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded">
                        {skill}
                      </span>
                  ))}
                </div>
             </div>
          )}

          {/* Languages Known */}
          {data.skills?.languages && data.skills.languages.length > 0 && data.section_visibility.languages_spoken && (
             <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b border-gray-300 pb-1 mb-4">
                  Languages Known
                </h2>
                <div className="flex flex-wrap gap-2">
                  {data.skills.languages.map((lang, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded">
                        {lang}
                      </span>
                  ))}
                </div>
             </div>
          )}

          {/* Private / Personal Details */}
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b border-gray-300 pb-1 mb-4">
              Personal Details
            </h2>
            <table className="w-full text-sm text-gray-700">
              <tbody>
                {data.personal_info.fathers_name && (
                  <tr>
                    <td className="py-1 font-semibold w-1/2 align-top">Father&apos;s Name</td>
                    <td className="py-1 w-1/2">: {data.personal_info.fathers_name}</td>
                  </tr>
                )}
                {data.personal_info.date_of_birth && (
                  <tr>
                    <td className="py-1 font-semibold w-1/2 align-top">Date of Birth</td>
                    <td className="py-1 w-1/2">: {new Date(data.personal_info.date_of_birth).toLocaleDateString('en-GB')}</td>
                  </tr>
                )}
                {data.personal_info.gender && (
                  <tr>
                    <td className="py-1 font-semibold w-1/2 align-top">Gender</td>
                    <td className="py-1 w-1/2">: {data.personal_info.gender}</td>
                  </tr>
                )}
                {data.personal_info.marital_status && (
                  <tr>
                    <td className="py-1 font-semibold w-1/2 align-top">Marital Status</td>
                    <td className="py-1 w-1/2">: {data.personal_info.marital_status}</td>
                  </tr>
                )}
                {data.personal_info.nationality && (
                  <tr>
                    <td className="py-1 font-semibold w-1/2 align-top">Nationality</td>
                    <td className="py-1 w-1/2">: {data.personal_info.nationality}</td>
                  </tr>
                )}
                {data.personal_info.aadhaar_number && (
                  <tr>
                    <td className="py-1 font-semibold w-1/2 align-top">Aadhaar No.</td>
                    <td className="py-1 w-1/2">: {data.personal_info.aadhaar_number}</td>
                  </tr>
                )}
                {data.personal_info.pan_number && (
                  <tr>
                    <td className="py-1 font-semibold w-1/2 align-top">PAN Card No.</td>
                    <td className="py-1 w-1/2">: {data.personal_info.pan_number}</td>
                  </tr>
                )}
                {data.personal_info.account_number && (
                  <tr>
                    <td className="py-1 font-semibold w-1/2 align-top">Bank A/C No.</td>
                    <td className="py-1 w-1/2">: {data.personal_info.account_number}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </div>
  )
}
