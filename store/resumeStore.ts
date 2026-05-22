import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ResumeData, PersonalInfo, Education, Experience, Project, Skill, ResumeSection } from '@/types/resume'

interface ResumeStore {
  // State
  resumeData: ResumeData
  selectedTemplate: string
  sections: ResumeSection[]
  isPreviewMode: boolean
  
  // Actions
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void
  addEducation: (education: Omit<Education, 'id'>) => void
  updateEducation: (id: string, education: Partial<Education>) => void
  removeEducation: (id: string) => void
  
  addExperience: (experience: Omit<Experience, 'id'>) => void
  updateExperience: (id: string, experience: Partial<Experience>) => void
  removeExperience: (id: string) => void
  
  addProject: (project: Omit<Project, 'id'>) => void
  updateProject: (id: string, project: Partial<Project>) => void
  removeProject: (id: string) => void
  
  addSkill: (skill: Omit<Skill, 'id'>) => void
  updateSkill: (id: string, skill: Partial<Skill>) => void
  removeSkill: (id: string) => void
  
  setSelectedTemplate: (templateId: string) => void
  updateSections: (sections: ResumeSection[]) => void
  toggleSectionVisibility: (sectionId: string) => void
  reorderSections: (sections: ResumeSection[]) => void
  
  setPreviewMode: (isPreview: boolean) => void
  resetResume: () => void
  loadSampleData: () => void
}

const initialPersonalInfo: PersonalInfo = {
  name: '',
  email: '',
  phone: '',
  location: '',
  website: '',
  linkedin: '',
  github: '',
  summary: ''
}

const initialSections: ResumeSection[] = [
  { id: 'personal', title: 'Personal Information', type: 'personal', order: 0, visible: true },
  { id: 'experience', title: 'Work Experience', type: 'experience', order: 1, visible: true },
  { id: 'education', title: 'Education', type: 'education', order: 2, visible: true },
  { id: 'projects', title: 'Projects', type: 'projects', order: 3, visible: true },
  { id: 'skills', title: 'Skills', type: 'skills', order: 4, visible: true }
]

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set, get) => ({
      // Initial state
      resumeData: {
        personalInfo: initialPersonalInfo,
        education: [],
        experience: [],
        projects: [],
        skills: []
      },
      selectedTemplate: 'modern',
      sections: initialSections,
      isPreviewMode: false,

      // Personal Info actions
      updatePersonalInfo: (info) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            personalInfo: { ...state.resumeData.personalInfo, ...info }
          }
        })),

      // Education actions
      addEducation: (education) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: [
              ...state.resumeData.education,
              { ...education, id: crypto.randomUUID() }
            ]
          }
        })),

      updateEducation: (id, education) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.map((edu) =>
              edu.id === id ? { ...edu, ...education } : edu
            )
          }
        })),

      removeEducation: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.filter((edu) => edu.id !== id)
          }
        })),

      // Experience actions
      addExperience: (experience) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: [
              ...state.resumeData.experience,
              { ...experience, id: crypto.randomUUID() }
            ]
          }
        })),

      updateExperience: (id, experience) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.map((exp) =>
              exp.id === id ? { ...exp, ...experience } : exp
            )
          }
        })),

      removeExperience: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.filter((exp) => exp.id !== id)
          }
        })),

      // Project actions
      addProject: (project) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: [
              ...state.resumeData.projects,
              { ...project, id: crypto.randomUUID() }
            ]
          }
        })),

      updateProject: (id, project) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.map((proj) =>
              proj.id === id ? { ...proj, ...project } : proj
            )
          }
        })),

      removeProject: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.filter((proj) => proj.id !== id)
          }
        })),

      // Skill actions
      addSkill: (skill) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: [
              ...state.resumeData.skills,
              { ...skill, id: crypto.randomUUID() }
            ]
          }
        })),

      updateSkill: (id, skill) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.map((sk) =>
              sk.id === id ? { ...sk, ...skill } : sk
            )
          }
        })),

      removeSkill: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.filter((sk) => sk.id !== id)
          }
        })),

      // Template and section actions
      setSelectedTemplate: (templateId) =>
        set({ selectedTemplate: templateId }),

      updateSections: (sections) =>
        set({ sections }),

      toggleSectionVisibility: (sectionId) =>
        set((state) => ({
          sections: state.sections.map((section) =>
            section.id === sectionId
              ? { ...section, visible: !section.visible }
              : section
          )
        })),

      reorderSections: (sections) =>
        set({ sections }),

      // Preview mode
      setPreviewMode: (isPreview) =>
        set({ isPreviewMode: isPreview }),

      // Reset and sample data
      resetResume: () =>
        set({
          resumeData: {
            personalInfo: initialPersonalInfo,
            education: [],
            experience: [],
            projects: [],
            skills: []
          },
          selectedTemplate: 'modern',
          sections: initialSections
        }),

      loadSampleData: () => {
        const sampleData: ResumeData = {
          personalInfo: {
            name: 'Sarah Johnson',
            email: 'sarah.johnson@email.com',
            phone: '+1 (555) 123-4567',
            location: 'New York, NY',
            website: 'https://sarahjohnson.com',
            linkedin: 'https://linkedin.com/in/sarahjohnson',
            github: '',
            summary: 'Results-driven professional with 8+ years of experience in strategic planning, team leadership, and project management. Proven track record of delivering exceptional results and driving organizational growth through innovative solutions and collaborative leadership.'
          },
          education: [
            {
              id: crypto.randomUUID(),
              institution: 'Harvard University',
              degree: 'Master of Business Administration',
              field: 'Business Administration',
              startDate: '2016-09',
              endDate: '2018-05',
              gpa: '3.9',
              description: 'Graduated with honors. Focus on Strategic Management, Leadership, and Financial Analysis.'
            },
            {
              id: crypto.randomUUID(),
              institution: 'University of Pennsylvania',
              degree: 'Bachelor of Arts',
              field: 'Marketing',
              startDate: '2012-09',
              endDate: '2016-05',
              gpa: '3.7',
              description: 'Dean\'s List. Relevant coursework: Digital Marketing, Consumer Behavior, Market Research, Brand Management.'
            }
          ],
          experience: [
            {
              id: crypto.randomUUID(),
              company: 'Global Corporation',
              position: 'Marketing Director',
              startDate: '2021-03',
              endDate: '2024-01',
              current: false,
              location: 'New York, NY',
              description: [
                'Led cross-functional team of 15 professionals in developing and executing comprehensive marketing strategies',
                'Increased brand awareness by 45% and customer engagement by 60% through innovative campaigns',
                'Managed annual marketing budget of $2.5M, achieving 20% cost savings while improving ROI',
                'Collaborated with executive leadership to align marketing initiatives with business objectives'
              ]
            },
            {
              id: crypto.randomUUID(),
              company: 'Innovate Solutions',
              position: 'Senior Marketing Manager',
              startDate: '2018-06',
              endDate: '2021-02',
              current: false,
              location: 'Boston, MA',
              description: [
                'Developed and implemented digital marketing campaigns that generated 500K+ qualified leads',
                'Managed social media strategy across 5 platforms, growing follower base by 300%',
                'Conducted market research and competitor analysis to identify growth opportunities',
                'Trained and mentored junior marketing team members'
              ]
            }
          ],
          projects: [
            {
              id: crypto.randomUUID(),
              name: 'Brand Revitalization Campaign',
              description: 'Led comprehensive brand refresh that increased market share by 15% and improved customer perception',
              technologies: ['Market Research', 'Brand Strategy', 'Digital Marketing', 'Analytics'],
              link: 'https://brand-campaign-portfolio.com',
              github: '',
              startDate: '2023-01',
              endDate: '2023-06'
            },
            {
              id: crypto.randomUUID(),
              name: 'Customer Loyalty Program',
              description: 'Designed and launched customer retention program that reduced churn by 25% and increased repeat purchases',
              technologies: ['Customer Analytics', 'CRM Systems', 'Email Marketing', 'Data Analysis'],
              link: '',
              github: '',
              startDate: '2022-09',
              endDate: '2023-02'
            }
          ],
          skills: [
            {
              id: crypto.randomUUID(),
              name: 'Strategic Planning',
              level: 'Expert',
              category: 'Leadership'
            },
            {
              id: crypto.randomUUID(),
              name: 'Digital Marketing',
              level: 'Expert',
              category: 'Marketing'
            },
            {
              id: crypto.randomUUID(),
              name: 'Project Management',
              level: 'Advanced',
              category: 'Management'
            },
            {
              id: crypto.randomUUID(),
              name: 'Data Analysis',
              level: 'Advanced',
              category: 'Analytics'
            },
            {
              id: crypto.randomUUID(),
              name: 'Team Leadership',
              level: 'Expert',
              category: 'Leadership'
            },
            {
              id: crypto.randomUUID(),
              name: 'Budget Management',
              level: 'Advanced',
              category: 'Finance'
            },
            {
              id: crypto.randomUUID(),
              name: 'Public Speaking',
              level: 'Advanced',
              category: 'Communication'
            },
            {
              id: crypto.randomUUID(),
              name: 'Market Research',
              level: 'Expert',
              category: 'Marketing'
            }
          ]
        }

        set({ resumeData: sampleData })
      }
    }),
    {
      name: 'resume-storage',
      partialize: (state) => ({
        resumeData: state.resumeData,
        selectedTemplate: state.selectedTemplate,
        sections: state.sections
      })
    }
  )
)
