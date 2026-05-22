import React from 'react'
import Link from 'next/link'
import { FileText, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Career Blog | Builder Pro',
  description: 'Career advice, resume tips, and interview strategies from the Builder Pro team.',
}

const dummyPosts = [
  {
    id: 1,
    title: 'How to Write a Resume That Beats the ATS',
    excerpt: 'Learn the secrets of Applicant Tracking Systems and how to ensure your resume actually gets seen by a human recruiter.',
    date: 'May 15, 2026',
    readTime: '5 min read',
    slug: 'beat-the-ats'
  },
  {
    id: 2,
    title: 'The Top 5 Resume Mistakes You Need to Avoid',
    excerpt: 'Are you making these common resume mistakes? Find out how to fix them and stand out from the crowd.',
    date: 'May 10, 2026',
    readTime: '4 min read',
    slug: 'resume-mistakes'
  },
  {
    id: 3,
    title: 'How to Quantify Your Achievements on a Resume',
    excerpt: 'Don\'t just list your responsibilities. Show your impact. Here is how to use numbers to make your resume shine.',
    date: 'May 02, 2026',
    readTime: '6 min read',
    slug: 'quantify-achievements'
  }
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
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
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Career Advice & Tips</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Everything you need to know about building a great resume and landing your dream job.
          </p>
        </div>

        <div className="space-y-8">
          {dummyPosts.map((post) => (
            <article key={post.id} className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-4 text-sm text-slate-500 mb-3">
                <time>{post.date}</time>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                <Link href={`/blog/${post.slug}`} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {post.title}
                </Link>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                {post.excerpt}
              </p>
              <Link href={`/blog/${post.slug}`} className="text-indigo-600 dark:text-indigo-400 font-semibold inline-flex items-center hover:underline">
                Read Article <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </article>
          ))}
        </div>
        
        {/* Ad Placeholder Bottom */}
        <div className="w-full h-24 bg-slate-200 dark:bg-slate-800 rounded-xl flex items-center justify-center border border-slate-300 dark:border-slate-700 text-slate-500 text-sm font-medium mt-16">
          Advertisement Space (AdSense)
        </div>
      </main>
    </div>
  )
}
