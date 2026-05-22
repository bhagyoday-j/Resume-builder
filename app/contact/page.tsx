import React from 'react'
import Link from 'next/link'
import { FileText, Mail } from 'lucide-react'

export const metadata = {
  title: 'Contact Us | Builder Pro',
  description: 'Get in touch with the Builder Pro team for support, feedback, or business inquiries.',
}

export default function ContactPage() {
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

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Contact Us</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
          We'd love to hear from you. Whether you have a question about our templates, pricing, or anything else, our team is ready to answer all your questions.
        </p>

        <div className="inline-flex flex-col items-center p-8 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
          <Mail className="w-12 h-12 text-indigo-600 mb-4" />
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Email Us</h3>
          <a href="mailto:support@builderpro.com" className="text-lg text-indigo-600 hover:underline">
            support@builderpro.com
          </a>
        </div>
      </main>
    </div>
  )
}
