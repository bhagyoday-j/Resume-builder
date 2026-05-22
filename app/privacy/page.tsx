import React from 'react'
import Link from 'next/link'
import { FileText } from 'lucide-react'

export const metadata = {
  title: 'Privacy Policy | Builder Pro',
  description: 'Privacy Policy for Builder Pro Resume Maker. We do not store your data on our servers.',
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center">
          <Link href="/" className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-bold text-xl">
            <FileText className="w-6 h-6" />
            <span>Builder Pro</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">Privacy Policy</h1>
        <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 space-y-6">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">1. Local Storage of Data</h2>
          <p>
            At Builder Pro, we prioritize your privacy. The information you enter into the resume builder is stored <strong>locally in your browser's storage</strong>. We do not transmit, save, or store your resume data on our servers.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">2. Cookies and Analytics</h2>
          <p>
            We may use third-party analytics (like Google Analytics) to understand how our website is used and to improve our service. These services may use cookies. You can choose to opt-out of cookies through your browser settings.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">3. Third-Party Advertisements</h2>
          <p>
            We use Google AdSense to display ads on our website. Google AdSense uses cookies to serve ads based on a user's prior visits to our website or other websites. You can opt out of personalized advertising by visiting Google's Ads Settings.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">4. Your Rights (GDPR)</h2>
          <p>
            Because we do not store your data on our servers, you have full control over it. To delete your data, simply clear your browser's local storage or use the "Clear" button in the resume builder interface.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">5. Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please <Link href="/contact" className="text-indigo-600 hover:underline">contact us</Link>.
          </p>
        </div>
      </main>
    </div>
  )
}
