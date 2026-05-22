'use client'

import React, { useState, useRef, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useResumeStore } from '@/store/resumeStore'
import { resumeTemplates, getTemplateComponent } from '@/lib/templates'
import { exportToPDF, generateResumeFilename } from '@/lib/pdfExport'
import { PersonalInfoForm } from '@/components/forms/PersonalInfoForm'
import { ExperienceForm } from '@/components/forms/ExperienceForm'
import { EducationForm } from '@/components/forms/EducationForm'
import { ProjectsForm } from '@/components/forms/ProjectsForm'
import { SkillsForm } from '@/components/forms/SkillsForm'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Download, RotateCcw, Eye, EyeOff, LayoutTemplate, Briefcase, GraduationCap, Code, PenTool, FileText, Sparkles, X, ChevronRight, Menu } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

function BuilderContent() {
  const searchParams = useSearchParams()
  const {
    resumeData,
    selectedTemplate,
    setSelectedTemplate,
    isPreviewMode,
    setPreviewMode,
    loadSampleData,
    resetResume
  } = useResumeStore()

  const [activeSection, setActiveSection] = useState('personal')
  const [showMobilePreview, setShowMobilePreview] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const resumeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const templateId = searchParams.get('template')
    if (templateId) {
      const template = resumeTemplates.find(t => t.id === templateId)
      if (template) {
        setSelectedTemplate(template.id)
      }
    }
  }, [searchParams, setSelectedTemplate])

  const sections = [
    { id: 'personal', title: 'Personal Info', icon: FileText, color: 'text-blue-500', bg: 'bg-blue-100' },
    { id: 'experience', title: 'Experience', icon: Briefcase, color: 'text-indigo-500', bg: 'bg-indigo-100' },
    { id: 'education', title: 'Education', icon: GraduationCap, color: 'text-purple-500', bg: 'bg-purple-100' },
    { id: 'projects', title: 'Projects', icon: Code, color: 'text-pink-500', bg: 'bg-pink-100' },
    { id: 'skills', title: 'Skills', icon: PenTool, color: 'text-rose-500', bg: 'bg-rose-100' }
  ]

  const renderForm = () => {
    switch (activeSection) {
      case 'personal': return <PersonalInfoForm />
      case 'experience': return <ExperienceForm />
      case 'education': return <EducationForm />
      case 'projects': return <ProjectsForm />
      case 'skills': return <SkillsForm />
      default: return <PersonalInfoForm />
    }
  }

  const TemplateComponent = getTemplateComponent(selectedTemplate)

  const handleDownloadPDF = async () => {
    // We use the native browser print dialog because it correctly supports modern CSS
    // including Tailwind v4's oklch/lab colors, whereas html2canvas fails on them.
    const originalTitle = document.title
    try {
      const filename = generateResumeFilename(resumeData).replace('.pdf', '')
      document.title = filename
      window.print()
    } catch (error) {
      console.error('PDF export failed:', error)
      alert('Failed to generate PDF. Please try again.')
    } finally {
      // Restore original title after a short delay to ensure print dialog picks it up
      setTimeout(() => {
        document.title = originalTitle
      }, 500)
    }
  }

  return (
    <div className="min-h-screen bg-slate-100/50 flex flex-col font-sans overflow-hidden">
      {/* Top Navbar */}
      <header className="glass-panel sticky top-0 z-50 border-b border-white/20">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center group">
                <div className="p-1.5 bg-primary/10 rounded-lg mr-2 group-hover:bg-primary/20 transition-colors">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <span className="font-bold text-slate-800 hidden sm:block">Builder Pro</span>
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={loadSampleData} className="hidden md:flex text-slate-600 hover:text-primary">
                <Sparkles className="w-4 h-4 mr-2" />
                Fill Sample Data
              </Button>
              <Button variant="ghost" size="sm" onClick={resetResume} className="hidden md:flex text-slate-600 hover:text-red-500 hover:bg-red-50">
                <RotateCcw className="w-4 h-4 mr-2" />
                Clear
              </Button>
              <div className="w-px h-6 bg-slate-200 mx-2 hidden md:block" />
              <Button
                variant={showMobilePreview ? "default" : "outline"}
                size="sm"
                className="lg:hidden"
                onClick={() => setShowMobilePreview(!showMobilePreview)}
              >
                {showMobilePreview ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                {showMobilePreview ? 'Edit' : 'Preview'}
              </Button>
              <Button
                onClick={handleDownloadPDF}
                disabled={isExporting}
                className="shadow-md shadow-primary/20"
              >
                <Download className="w-4 h-4 mr-2" />
                {isExporting ? 'Exporting...' : 'Download PDF'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-screen-2xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex gap-8 h-[calc(100vh-4rem)]">

        {/* Left Sidebar - Navigation & Editor */}
        <div className={`flex flex-col gap-6 lg:w-[600px] w-full h-full overflow-y-auto pr-2 pb-20 custom-scrollbar ${showMobilePreview ? 'hidden lg:flex' : 'flex'}`}>

          {/* Main Content Area */}
          <div className="space-y-6">
            <Card className="border-none shadow-lg bg-white/60 backdrop-blur-xl">
              <CardContent className="p-2">
                <div className="flex overflow-x-auto no-scrollbar gap-2 p-1">
                  {sections.map((section) => {
                    const isActive = activeSection === section.id
                    return (
                      <button
                        key={section.id}
                        onClick={() => setActiveSection(section.id)}
                        className={`flex items-center flex-shrink-0 gap-2 px-4 py-2.5 rounded-xl transition-all duration-300 font-medium text-sm
                          ${isActive
                            ? 'bg-white shadow-sm text-slate-900 border border-slate-200'
                            : 'text-slate-500 hover:bg-white/50 hover:text-slate-700 border border-transparent'
                          }
                        `}
                      >
                        <div className={`p-1 rounded-md ${isActive ? section.bg : 'bg-transparent'}`}>
                          <section.icon className={`w-4 h-4 ${isActive ? section.color : 'text-slate-400'}`} />
                        </div>
                        {section.title}
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderForm()}
              </motion.div>
            </AnimatePresence>

            {/* Template Selector in Editor */}
            <Card className="border-none shadow-lg bg-white/60 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
                  <LayoutTemplate className="w-5 h-5 text-indigo-500" />
                  Select Template
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {resumeTemplates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      className={`text-left p-3 rounded-xl border transition-all duration-200 flex flex-col gap-1
                        ${selectedTemplate === template.id
                          ? 'border-indigo-500 bg-indigo-50/50 shadow-sm ring-1 ring-indigo-500'
                          : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                        }
                      `}
                    >
                      <span className={`text-sm font-semibold ${selectedTemplate === template.id ? 'text-indigo-700' : 'text-slate-700'}`}>
                        {template.name}
                      </span>
                      <span className="text-xs text-slate-500 truncate w-full">{template.description}</span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Panel - Live Preview */}
        <div className={`hidden lg:flex flex-1 h-full flex-col ${showMobilePreview ? '!flex w-full absolute inset-0 z-40 bg-slate-100 p-4' : ''}`}>
          <div className="flex-1 bg-slate-200/50 rounded-2xl border border-slate-300/50 shadow-inner overflow-hidden flex flex-col relative">
            {/* Toolbar above preview */}
            <div className="h-12 border-b border-slate-300/50 bg-slate-100/80 backdrop-blur-md flex items-center justify-between px-4 z-10">
              <span className="text-xs font-semibold text-slate-500 tracking-wider uppercase">Live Preview</span>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
              </div>
            </div>

            {/* Preview Area */}
            <div className="flex-1 overflow-y-auto flex items-start justify-center p-8 relative preview-container">
              {/* Decorative dots background */}
              <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

              <div
                className="bg-white shadow-[0_20px_50px_rgba(8,_112,_184,_0.07)] print:shadow-none w-full max-w-[210mm] min-h-[297mm] relative z-10 print:m-0"
                ref={resumeRef}
                style={{
                  transformOrigin: 'top center',
                }}
              >
                {TemplateComponent && <TemplateComponent data={resumeData} />}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: rgba(148, 163, 184, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: rgba(148, 163, 184, 0.5);
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @media print {
          body * {
            visibility: hidden;
          }
          .preview-container, .preview-container * {
            visibility: visible;
          }
          .preview-container {
            position: absolute;
            left: 0;
            top: 0;
            padding: 0;
            margin: 0;
            background: white;
            box-shadow: none;
          }
        }
      `}</style>
    </div>
  )
}

export default function BuilderPage() {
  return (
    <React.Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading builder...</div>}>
      <BuilderContent />
    </React.Suspense>
  )
}
