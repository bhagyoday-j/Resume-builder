import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Sparkles, FileText, CheckCircle, Zap, Moon } from 'lucide-react'
import Image from 'next/image'

export const metadata = {
  title: 'Free Professional Resume Builder | Create Resume in Minutes',
  description: 'Build a production-ready, SEO-friendly resume without signing up. Choose from premium templates, preview in real-time, and download as PDF instantly.',
  keywords: 'resume builder, free resume, cv maker, professional resume templates, make resume online',
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans dark:bg-slate-950 transition-colors duration-300">
      {/* Navbar */}
      <nav className="fixed w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md z-50 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-bold text-xl">
              <FileText className="w-6 h-6" />
              <span>Builder Pro</span>
            </Link>
            <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600 dark:text-slate-300">
              <Link href="/templates" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Templates</Link>
              <Link href="/blog" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Career Blog</Link>
              <Link href="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">About Us</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/builder">
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-6">
                  Build My Resume
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto z-10 relative">
            <div className="inline-flex items-center space-x-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4" />
              <span>100% Free. No Sign Up Required.</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8">
              The Only Resume <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Builder</span> You Need.
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
              Create a professional, ATS-friendly resume in minutes. Choose from beautiful templates, customize everything, and land your dream job.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/builder">
                <Button size="lg" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 text-lg h-14">
                  Create Resume Now
                </Button>
              </Link>
              <Link href="/templates">
                <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-8 text-lg h-14 border-slate-300 dark:border-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800">
                  View Templates
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">✨ Fast • Secure • Stored Locally</p>
          </div>
        </div>

        {/* Ad Placeholder Top */}
        <div className="max-w-4xl mx-auto mt-16 p-4">
          <div className="w-full h-24 bg-slate-200 dark:bg-slate-800 rounded-xl flex items-center justify-center border border-slate-300 dark:border-slate-700 text-slate-500 text-sm font-medium">
            Advertisement Space (AdSense)
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Instant Preview</h3>
              <p className="text-slate-600 dark:text-slate-400">See your changes in real-time. What you see is exactly what you get when you download your PDF.</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">ATS Friendly</h3>
              <p className="text-slate-600 dark:text-slate-400">Our templates are designed to pass through Applicant Tracking Systems, ensuring human eyes see your application.</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-xl flex items-center justify-center mb-6">
                <Moon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Privacy First</h3>
              <p className="text-slate-600 dark:text-slate-400">We don't store your data on our servers. Everything is saved locally in your browser for maximum privacy.</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <Link href="/" className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-bold text-xl mb-6">
                <FileText className="w-6 h-6" />
                <span>Builder Pro</span>
              </Link>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                The fastest way to create a professional resume. Free, secure, and easy to use.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link href="/builder" className="hover:text-indigo-600">Resume Builder</Link></li>
                <li><Link href="/templates" className="hover:text-indigo-600">Templates</Link></li>
                <li><Link href="/examples" className="hover:text-indigo-600">Examples</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link href="/blog" className="hover:text-indigo-600">Career Blog</Link></li>
                <li><Link href="/about" className="hover:text-indigo-600">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-indigo-600">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link href="/privacy" className="hover:text-indigo-600">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-indigo-600">Terms of Service</Link></li>
                <li><Link href="/disclaimer" className="hover:text-indigo-600">Disclaimer</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
            <p>© {new Date().getFullYear()} Builder Pro. All rights reserved.</p>
            <div className="mt-4 md:mt-0 space-x-4">
              {/* Social icons can go here */}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
