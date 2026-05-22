import React from 'react'
import Link from 'next/link'
import { FileText, Users, Target, Shield } from 'lucide-react'

export const metadata = {
  title: 'About Us | Builder Pro',
  description: 'Learn more about Builder Pro, our mission, and why we built the best free resume builder.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center">
          <Link href="/" className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-bold text-xl">
            <FileText className="w-6 h-6" />
            <span>Builder Pro</span>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white mb-6">Our Mission</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            To empower job seekers around the world with professional, accessible, and privacy-respecting tools to build their careers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl">
            <Users className="w-10 h-10 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Free for Everyone</h3>
            <p className="text-slate-600 dark:text-slate-400">We believe great career tools shouldn't be locked behind a paywall.</p>
          </div>
          <div className="text-center p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl">
            <Shield className="w-10 h-10 text-emerald-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Privacy First</h3>
            <p className="text-slate-600 dark:text-slate-400">Your data stays on your device. We never store or sell your personal information.</p>
          </div>
          <div className="text-center p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl">
            <Target className="w-10 h-10 text-purple-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">ATS Optimized</h3>
            <p className="text-slate-600 dark:text-slate-400">Our templates are crafted to pass through Applicant Tracking Systems flawlessly.</p>
          </div>
        </div>

        <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">The Story Behind Builder Pro</h2>
          <p>
            Building a resume shouldn't be a frustrating experience. We noticed that most online resume builders either charge hidden fees right when you want to download your PDF, or they require you to create an account and hand over your personal data.
          </p>
          <p>
            That's why we created Builder Pro. It's an open, fully client-side tool that leverages modern web technologies to give you a real-time, WYSIWYG (What You See Is What You Get) editing experience. 
          </p>
        </div>
      </main>
    </div>
  )
}
