import { create } from 'zustand'

export type PersonalInfo = {
  full_name: string
  email: string
  phone: string
  address: string
  linkedin_url: string
  portfolio_url: string
  photo_url: string
  aadhaar_number: string
  pan_number: string
  account_number: string
  gender: string
  fathers_name: string
  nationality: string
  marital_status: string
  date_of_birth: string
}

export type Experience = {
  id: string
  company: string
  title: string
  location: string
  start_date: string
  end_date: string
  is_current: boolean
  description: string
}

export type Education = {
  id: string
  institution: string
  degree: string
  field_of_study: string
  start_year: string
  end_year: string
  gpa: string
  description: string
}

export type Skills = {
  technical: string[]
  soft: string[]
  languages: string[]
  tools: string[]
}

export type Project = {
  id: string
  title: string
  description: string
  tech_stack: string[]
  live_url: string
  github_url: string
}

export type Certification = {
  id: string
  name: string
  issuer: string
  date: string
  url: string
}

export type Award = {
  id: string
  title: string
  issuer: string
  date: string
  description: string
}

export type SectionVisibility = {
  summary: boolean
  experience: boolean
  education: boolean
  skills: boolean
  projects: boolean
  certifications: boolean
  awards: boolean
  languages_spoken: boolean
}

export type ResumeData = {
  personal_info: PersonalInfo
  summary: string
  experience: Experience[]
  education: Education[]
  skills: Skills
  projects: Project[]
  certifications: Certification[]
  awards: Award[]
  languages_spoken: { id: string, language: string, proficiency: string }[]
  section_order: string[]
  section_visibility: SectionVisibility
}

interface ResumeState {
  resumeId: string | null
  templateId: string
  accentColor: string
  fontFamily: string
  data: ResumeData
  setResumeId: (id: string) => void
  setTemplateId: (id: string) => void
  setAccentColor: (color: string) => void
  setFontFamily: (font: string) => void
  setPersonalInfo: (info: Partial<PersonalInfo>) => void
  setSummary: (summary: string) => void
  
  // Array operations
  addExperience: (exp: Experience) => void
  updateExperience: (id: string, exp: Partial<Experience>) => void
  removeExperience: (id: string) => void
  
  addEducation: (edu: Education) => void
  updateEducation: (id: string, edu: Partial<Education>) => void
  removeEducation: (id: string) => void
  
  setSkills: (skills: Partial<Skills>) => void
  
  addProject: (proj: Project) => void
  updateProject: (id: string, proj: Partial<Project>) => void
  removeProject: (id: string) => void
  
  addCertification: (cert: Certification) => void
  updateCertification: (id: string, cert: Partial<Certification>) => void
  removeCertification: (id: string) => void

  updateSectionVisibility: (section: keyof SectionVisibility, isVisible: boolean) => void
  setSectionOrder: (order: string[]) => void

  loadData: (data: ResumeData, meta: { id: string, template_id: string, accent_color: string, font_family: string }) => void
}

const defaultData: ResumeData = {
  personal_info: {
    full_name: '',
    email: '',
    phone: '',
    address: '',
    linkedin_url: '',
    portfolio_url: '',
    photo_url: '',
    aadhaar_number: '',
    pan_number: '',
    account_number: '',
    gender: '',
    fathers_name: '',
    nationality: '',
    marital_status: '',
    date_of_birth: ''
  },
  summary: '',
  experience: [],
  education: [],
  skills: { technical: [], soft: [], languages: [], tools: [] },
  projects: [],
  certifications: [],
  awards: [],
  languages_spoken: [],
  section_order: ['personal_info', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'awards', 'languages_spoken'],
  section_visibility: {
    summary: true,
    experience: true,
    education: true,
    skills: true,
    projects: true,
    certifications: true,
    awards: true,
    languages_spoken: true
  }
}

export const useResumeStore = create<ResumeState>((set) => ({
  resumeId: null,
  templateId: 'tpl-001',
  accentColor: '#1E40AF',
  fontFamily: 'inter',
  data: defaultData,

  setResumeId: (id) => set({ resumeId: id }),
  setTemplateId: (id) => set({ templateId: id }),
  setAccentColor: (color) => set({ accentColor: color }),
  setFontFamily: (font) => set({ fontFamily: font }),
  
  setPersonalInfo: (info) => set((state) => ({ data: { ...state.data, personal_info: { ...state.data.personal_info, ...info } } })),
  setSummary: (summary) => set((state) => ({ data: { ...state.data, summary } })),

  addExperience: (exp) => set((state) => ({ data: { ...state.data, experience: [...state.data.experience, exp] } })),
  updateExperience: (id, exp) => set((state) => ({
    data: { ...state.data, experience: state.data.experience.map(e => e.id === id ? { ...e, ...exp } : e) }
  })),
  removeExperience: (id) => set((state) => ({
    data: { ...state.data, experience: state.data.experience.filter(e => e.id !== id) }
  })),

  addEducation: (edu) => set((state) => ({ data: { ...state.data, education: [...state.data.education, edu] } })),
  updateEducation: (id, edu) => set((state) => ({
    data: { ...state.data, education: state.data.education.map(e => e.id === id ? { ...e, ...edu } : e) }
  })),
  removeEducation: (id) => set((state) => ({
    data: { ...state.data, education: state.data.education.filter(e => e.id !== id) }
  })),

  setSkills: (skills) => set((state) => ({ data: { ...state.data, skills: { ...state.data.skills, ...skills } } })),

  addProject: (proj) => set((state) => ({ data: { ...state.data, projects: [...state.data.projects, proj] } })),
  updateProject: (id, proj) => set((state) => ({
    data: { ...state.data, projects: state.data.projects.map(e => e.id === id ? { ...e, ...proj } : e) }
  })),
  removeProject: (id) => set((state) => ({
    data: { ...state.data, projects: state.data.projects.filter(e => e.id !== id) }
  })),

  addCertification: (cert) => set((state) => ({ data: { ...state.data, certifications: [...state.data.certifications, cert] } })),
  updateCertification: (id, cert) => set((state) => ({
    data: { ...state.data, certifications: state.data.certifications.map(e => e.id === id ? { ...e, ...cert } : e) }
  })),
  removeCertification: (id) => set((state) => ({
    data: { ...state.data, certifications: state.data.certifications.filter(e => e.id !== id) }
  })),

  updateSectionVisibility: (section, isVisible) => set((state) => ({
    data: { ...state.data, section_visibility: { ...state.data.section_visibility, [section]: isVisible } }
  })),
  setSectionOrder: (order) => set((state) => ({ data: { ...state.data, section_order: order } })),

  loadData: (data, meta) => set({
    resumeId: meta.id,
    templateId: meta.template_id,
    accentColor: meta.accent_color,
    fontFamily: meta.font_family,
    data: { ...defaultData, ...data } // Merge with default to catch missing fields
  })
}))
