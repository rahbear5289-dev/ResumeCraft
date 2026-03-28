'use client'

import { useResumeStore, Experience, Education } from '@/store/useResumeStore'
import Image from 'next/image'
import { v4 as uuidv4 } from 'uuid'
import { Plus, Trash2, Brain, ChevronDown, ChevronRight, GripVertical, Upload } from 'lucide-react'
import { useState, useRef } from 'react'

export default function ResumeForm() {
  const data = useResumeStore(state => state.data)
  const setPersonalInfo = useResumeStore(state => state.setPersonalInfo)
  const setSummary = useResumeStore(state => state.setSummary)
  
  const addExperience = useResumeStore(state => state.addExperience)
  const updateExperience = useResumeStore(state => state.updateExperience)
  const removeExperience = useResumeStore(state => state.removeExperience)
  
  const addEducation = useResumeStore(state => state.addEducation)
  const updateEducation = useResumeStore(state => state.updateEducation)
  const removeEducation = useResumeStore(state => state.removeEducation)

  const setSkills = useResumeStore(state => state.setSkills)
  
  const [openSection, setOpenSection] = useState<string>('personal_info')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const toggleSection = (section: string) => {
    setOpenSection(prev => prev === section ? '' : section)
  }

  const handleAIGenerateSummary = async () => {
    const jobTitle = data.experience[0]?.title || 'Professional'
    setSummary(`Dedicated and results-driven ${jobTitle} with a proven track record of success. Skilled in driving project excellence and leveraging technical expertise to deliver comprehensive solutions that meet business objectives.`)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("File must be smaller than 2MB")
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        setPersonalInfo({ photo_url: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const SectionHeader = ({ id, title }: { id: string, title: string }) => (
    <button 
      onClick={() => toggleSection(id)}
      className="w-full flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none mb-3"
    >
      <div className="flex items-center text-gray-900 font-bold text-lg">
        <span className="w-8 flex items-center justify-center text-gray-400">
          <GripVertical className="w-5 h-5 cursor-grab" />
        </span>
        {title}
      </div>
      {openSection === id ? <ChevronDown className="w-5 h-5 text-gray-500" /> : <ChevronRight className="w-5 h-5 text-gray-500" />}
    </button>
  )

  const inputClass = "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent transition-all shadow-sm bg-white"
  const labelClass = "block text-sm font-semibold text-gray-700 mb-1"

  return (
    <div className="space-y-6">
      
      {/* 1. Photo and Private Details */}
      <div className="mb-2">
        <SectionHeader id="private_details" title="Private Details & Photo" />
        {openSection === 'private_details' && (
          <div className="p-5 border border-gray-200 rounded-lg bg-white shadow-sm space-y-4 animate-in fade-in slide-in-from-top-2">
            
            <div className="flex items-center space-x-6 mb-4">
              <div className="w-24 h-24 rounded-full bg-gray-100 border border-gray-300 flex items-center justify-center overflow-hidden shrink-0">
                {data.personal_info.photo_url ? (
                  <Image src={data.personal_info.photo_url} alt="Profile" width={96} height={96} className="w-full h-full object-cover" unoptimized />
                ) : (
                  <span className="text-sm text-gray-400">No Photo</span>
                )}
              </div>
              <div>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 border border-blue-200 text-blue-600 font-medium rounded-md hover:bg-blue-50 transition-colors flex items-center text-sm shadow-sm"
                >
                  <Upload className="w-4 h-4 mr-2" /> Upload Gallery Photo
                </button>
                <input 
                  type="file" 
                  accept="image/*" 
                  ref={fileInputRef} 
                  className="hidden" 
                  onChange={handleImageUpload}
                />
                <p className="text-xs text-gray-500 mt-2">Recommended: Square format, PNG or JPG max 2MB.</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Aadhaar Number</label>
                <input 
                  type="text" 
                  value={data.personal_info.aadhaar_number} 
                  onChange={e => setPersonalInfo({ aadhaar_number: e.target.value })} 
                  className={inputClass} 
                  placeholder="e.g. 1234 5678 9012"
                />
              </div>
              <div>
                <label className={labelClass}>PAN Card Number</label>
                <input 
                  type="text" 
                  value={data.personal_info.pan_number} 
                  onChange={e => setPersonalInfo({ pan_number: e.target.value })} 
                  className={inputClass} 
                  placeholder="e.g. ABCDE1234F"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Bank Account Number</label>
              <input 
                type="text" 
                value={data.personal_info.account_number} 
                onChange={e => setPersonalInfo({ account_number: e.target.value })} 
                className={inputClass} 
                placeholder="e.g. 0000 1111 2222 3333"
              />
            </div>

          </div>
        )}
      </div>

      {/* 2. Personal Information */}
      <div className="mb-2">
        <SectionHeader id="personal_info" title="Personal Details" />
        {openSection === 'personal_info' && (
          <div className="p-5 border border-gray-200 rounded-lg bg-white shadow-sm space-y-4 animate-in fade-in slide-in-from-top-2">
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Full Name *</label>
                <input 
                  type="text" 
                  value={data.personal_info.full_name} 
                  onChange={e => setPersonalInfo({ full_name: e.target.value })} 
                  className={inputClass} 
                  placeholder="e.g. John Doe"
                />
              </div>
              <div>
                 <label className={labelClass}>Email *</label>
                 <input 
                   type="email" 
                   value={data.personal_info.email} 
                   onChange={e => setPersonalInfo({ email: e.target.value })} 
                   className={inputClass} 
                   placeholder="e.g. john@example.com"
                 />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Phone *</label>
                <input 
                  type="tel" 
                  value={data.personal_info.phone} 
                  onChange={e => setPersonalInfo({ phone: e.target.value })} 
                  className={inputClass}
                  placeholder="e.g. +91 9876543210"
                />
              </div>
              <div>
                <label className={labelClass}>Date of Birth *</label>
                <input 
                  type="date" 
                  value={data.personal_info.date_of_birth} 
                  onChange={e => setPersonalInfo({ date_of_birth: e.target.value })} 
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Father&apos;s Name *</label>
                <input 
                  type="text" 
                  value={data.personal_info.fathers_name} 
                  onChange={e => setPersonalInfo({ fathers_name: e.target.value })} 
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Gender *</label>
                <select 
                  value={data.personal_info.gender} 
                  onChange={e => setPersonalInfo({ gender: e.target.value })} 
                  className={inputClass}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Marital Status *</label>
                <select 
                  value={data.personal_info.marital_status} 
                  onChange={e => setPersonalInfo({ marital_status: e.target.value })} 
                  className={inputClass}
                >
                  <option value="">Select</option>
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Nationality *</label>
                <input 
                  type="text" 
                  value={data.personal_info.nationality} 
                  onChange={e => setPersonalInfo({ nationality: e.target.value })} 
                  className={inputClass}
                  placeholder="e.g. Indian"
                />
              </div>
            </div>
            
            <div>
              <label className={labelClass}>Address / Location</label>
              <input 
                type="text" 
                value={data.personal_info.address} 
                onChange={e => setPersonalInfo({ address: e.target.value })} 
                className={inputClass}
                placeholder="e.g. Mumbai, India"
              />
            </div>
            
          </div>
        )}
      </div>

      {/* 3. Professional Summary / Career Objective */}
      <div className="mb-2">
        <SectionHeader id="summary" title="Career Objective" />
        {openSection === 'summary' && (
          <div className="p-5 border border-gray-200 rounded-lg bg-white shadow-sm animate-in fade-in slide-in-from-top-2">
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm text-gray-500">Write a short career objective or professional summary.</p>
              <button 
                onClick={handleAIGenerateSummary}
                className="flex items-center text-sm font-medium text-purple-600 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-md transition-colors border border-purple-100"
              >
                <Brain className="w-4 h-4 mr-1.5" />
                AI Generate
              </button>
            </div>
            <textarea 
              value={data.summary || ''} 
              onChange={e => setSummary(e.target.value)} 
              rows={5}
              className={`${inputClass} resize-none mb-1`}
              placeholder="e.g. Seeking a challenging role in a dynamic organization..."
            />
            <div className="text-right text-xs text-gray-400 font-medium">
               {(data.summary || '').length} / 500 characters
            </div>
          </div>
        )}
      </div>

      {/* 4. Education / Qualifications */}
      <div className="mb-2">
        <SectionHeader id="education" title="Qualifications (Education)" />
        {openSection === 'education' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
            {data.education.map((edu: Education) => (
              <div key={edu.id} className="p-5 border border-gray-200 rounded-lg bg-white shadow-sm relative group">
                <button 
                  onClick={() => removeEducation(edu.id)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors bg-white p-1 rounded-md opacity-0 group-hover:opacity-100 border border-transparent hover:border-red-100 shadow-sm hover:bg-red-50"
                  title="Remove education"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className={labelClass}>Degree/Course</label>
                    <input 
                      type="text" 
                      value={edu.degree} 
                      onChange={e => updateEducation(edu.id, { degree: e.target.value })} 
                      className={inputClass} 
                      placeholder="e.g. B.Tech Computer Science"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Institution/University</label>
                    <input 
                      type="text" 
                      value={edu.institution} 
                      onChange={e => updateEducation(edu.id, { institution: e.target.value })} 
                      className={inputClass} 
                      placeholder="e.g. IIT Delhi"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Start Year</label>
                    <input 
                      type="text" 
                      value={edu.start_year} 
                      onChange={e => updateEducation(edu.id, { start_year: e.target.value })} 
                      className={inputClass} 
                      placeholder="2018"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>End Year</label>
                    <input 
                      type="text" 
                      value={edu.end_year} 
                      onChange={e => updateEducation(edu.id, { end_year: e.target.value })} 
                      className={inputClass} 
                      placeholder="2022"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Grade/GPA/Percentage</label>
                    <input 
                      type="text" 
                      value={edu.gpa} 
                      onChange={e => updateEducation(edu.id, { gpa: e.target.value })} 
                      className={inputClass} 
                      placeholder="e.g. 8.5 CGPA or 85%"
                    />
                  </div>
                </div>
              </div>
            ))}
            
            <button 
              onClick={() => addEducation({ id: uuidv4(), institution: '', degree: '', field_of_study: '', start_year: '', end_year: '', gpa: '', description: '' })}
              className="w-full flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg text-blue-600 font-bold hover:bg-blue-50 hover:border-blue-400 hover:text-blue-700 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Plus className="w-5 h-5 mr-2" /> Add Qualification
            </button>
          </div>
        )}
      </div>

      {/* 5. Work Experience */}
      <div className="mb-2">
        <SectionHeader id="experience" title="Work Experience" />
        {openSection === 'experience' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
            {data.experience.map((exp: Experience) => (
              <div key={exp.id} className="p-5 border border-gray-200 rounded-lg bg-white shadow-sm relative group">
                <button 
                  onClick={() => removeExperience(exp.id)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors bg-white p-1 rounded-md opacity-0 group-hover:opacity-100 border border-transparent hover:border-red-100 shadow-sm hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className={labelClass}>Job Title</label>
                    <input 
                      type="text" 
                      value={exp.title} 
                      onChange={e => updateExperience(exp.id, { title: e.target.value })} 
                      className={inputClass} 
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Company</label>
                    <input 
                      type="text" 
                      value={exp.company} 
                      onChange={e => updateExperience(exp.id, { company: e.target.value })} 
                      className={inputClass} 
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                   <div>
                      <label className={labelClass}>Date (e.g. 2020 - 2023)</label>
                      <input 
                        type="text" 
                        value={exp.start_date} 
                        onChange={e => updateExperience(exp.id, { start_date: e.target.value })} 
                        className={inputClass} 
                      />
                    </div>
                  <div>
                    <label className={labelClass}>Location</label>
                    <input 
                      type="text" 
                      value={exp.location} 
                      onChange={e => updateExperience(exp.id, { location: e.target.value })} 
                      className={inputClass} 
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                     <label className={labelClass}>Description & Responsibilities</label>
                     <button className="text-xs font-medium text-purple-600 flex items-center bg-purple-50 px-2 py-1 rounded hover:bg-purple-100 transition-colors">
                        <Brain className="w-3 h-3 mr-1" /> AI Enhance
                     </button>
                  </div>
                  <textarea 
                    value={exp.description} 
                    onChange={e => updateExperience(exp.id, { description: e.target.value })} 
                    rows={4}
                    className={`${inputClass} resize-y leading-relaxed`}
                  />
                </div>
              </div>
            ))}
            
            <button 
              onClick={() => addExperience({ id: uuidv4(), company: '', title: '', location: '', start_date: '', end_date: '', is_current: false, description: '' })}
              className="w-full flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg text-blue-600 font-bold hover:bg-blue-50 hover:border-blue-400 hover:text-blue-700 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Plus className="w-5 h-5 mr-2" /> Add Work Experience
            </button>
          </div>
        )}
      </div>

      {/* 6. Skills */}
      <div className="mb-2">
        <SectionHeader id="skills" title="Skills" />
        {openSection === 'skills' && (
          <div className="p-5 border border-gray-200 rounded-lg bg-white shadow-sm animate-in fade-in slide-in-from-top-2">
            <label className={labelClass}>Enter skills separated by commas</label>
            <textarea 
              value={data.skills?.technical?.join(', ') || ''} 
              onChange={e => setSkills({ technical: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
              rows={3}
              className={`${inputClass} resize-none`}
              placeholder="e.g. JavaScript, HTML, CSS, React, Project Management, Communication"
            />
          </div>
        )}
      </div>

      {/* 7. Languages Known */}
       <div className="mb-2">
        <SectionHeader id="languages" title="Languages Known *" />
        {openSection === 'languages' && (
          <div className="p-5 border border-gray-200 rounded-lg bg-white shadow-sm animate-in fade-in slide-in-from-top-2">
            <label className={labelClass}>Enter languages separated by commas</label>
            {/* We map this to the Languages array if needed, but for simplicity we can store in skills.languages or just strings */}
            <input 
              type="text" 
              value={data.skills?.languages?.join(', ') || ''} 
              onChange={e => setSkills({ languages: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
              className={inputClass}
              placeholder="e.g. English, Hindi, Spanish"
            />
          </div>
        )}
      </div>

    </div>
  )
}
