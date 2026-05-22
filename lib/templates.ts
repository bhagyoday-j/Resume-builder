import { ResumeTemplate } from '@/types/resume'
import { ModernTemplate } from '@/components/templates/ModernTemplate'
import { MinimalTemplate } from '@/components/templates/MinimalTemplate'
import { CreativeTemplate } from '@/components/templates/CreativeTemplate'
import { ProfessionalTemplate } from '@/components/templates/ProfessionalTemplate'
import { ExecutiveTemplate } from '@/components/templates/ExecutiveTemplate'

export const resumeTemplates: ResumeTemplate[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and contemporary design perfect for any industry',
    preview: '/templates/modern-preview.png',
    component: ModernTemplate
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and elegant design that highlights your achievements',
    preview: '/templates/minimal-preview.png',
    component: MinimalTemplate
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Eye-catching design for professionals who want to stand out',
    preview: '/templates/creative-preview.png',
    component: CreativeTemplate
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Classic design trusted by employers across all industries',
    preview: '/templates/professional-preview.png',
    component: ProfessionalTemplate
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Sophisticated design for experienced professionals and leaders',
    preview: '/templates/executive-preview.png',
    component: ExecutiveTemplate
  }
]

export const getTemplateById = (id: string): ResumeTemplate | undefined => {
  return resumeTemplates.find(template => template.id === id)
}

export const getTemplateComponent = (id: string) => {
  const template = getTemplateById(id)
  return template?.component
}
