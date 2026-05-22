import React from 'react'
import Link from 'next/link'
import { FileText } from 'lucide-react'

export const metadata = {
  title: 'Terms of Service | Builder Pro',
  description: 'Terms of Service for Builder Pro Resume Maker.',
}

export default function TermsPage() {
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

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">Terms of Service</h1>
        <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 space-y-6">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing and using Builder Pro, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">2. Use of Service</h2>
          <p>
            Builder Pro provides a free online resume builder. The service is provided "as is" without any warranties. We reserve the right to modify or discontinue the service at any time.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">3. User Responsibility</h2>
          <p>
            You are entirely responsible for the content of your resume. We do not verify the accuracy of the information you input.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">4. Limitation of Liability</h2>
          <p>
            Builder Pro shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses.
          </p>
        </div>
      </main>
    </div>
  )
}
