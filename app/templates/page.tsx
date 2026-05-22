import React from 'react'
import Link from 'next/link'
import { FileText, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { resumeTemplates } from '@/lib/templates'

export const metadata = {
  title: 'Resume Templates | Builder Pro',
  description: 'Choose from our professional, ATS-friendly resume templates. Customize colors, fonts, and layouts to make it your own.',
}

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-bold text-xl">
            <FileText className="w-6 h-6" />
            <span>Builder Pro</span>
          </Link>
          <Link href="/builder">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full">
              Go to Builder
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Professional Resume Templates</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Our templates are tested by hiring managers and optimized for Applicant Tracking Systems (ATS). Choose one to start building your career.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resumeTemplates.map((template) => (
            <div key={template.id} className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow flex flex-col">
              <div className="aspect-[1/1.4] bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-800 p-8 flex items-center justify-center relative group">
                <div className="absolute inset-0 bg-indigo-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10 backdrop-blur-sm">
                  <Link href={`/builder?template=${template.id}`}>
                    <Button size="lg" className="bg-white text-indigo-900 hover:bg-indigo-50 font-bold">
                      Use Template
                    </Button>
                  </Link>
                </div>
                <div className="w-full h-full bg-white shadow-sm flex flex-col p-4 text-[4px] leading-tight text-slate-300 pointer-events-none select-none">
                  {/* Abstract representation of a resume for the thumbnail */}
                  <div className="w-1/2 h-2 bg-slate-300 rounded mb-2"></div>
                  <div className="w-1/3 h-1 bg-slate-200 rounded mb-4"></div>
                  <div className="w-full h-1 bg-slate-200 rounded mb-1"></div>
                  <div className="w-full h-1 bg-slate-200 rounded mb-1"></div>
                  <div className="w-4/5 h-1 bg-slate-200 rounded mb-4"></div>
                  <div className="w-1/4 h-2 bg-slate-300 rounded mb-2 mt-4"></div>
                  <div className="w-full h-1 bg-slate-200 rounded mb-1"></div>
                  <div className="w-full h-1 bg-slate-200 rounded mb-1"></div>
                  <div className="w-4/5 h-1 bg-slate-200 rounded mb-4"></div>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{template.name}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{template.description}</p>
                </div>
                <Link href={`/builder?template=${template.id}`} className="text-indigo-600 dark:text-indigo-400 font-semibold inline-flex items-center hover:underline">
                  Start with this <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
