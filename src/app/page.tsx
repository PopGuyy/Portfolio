"use client"

import Link from 'next/link'
import { Github, Download, FileText, Mail } from 'lucide-react'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white">
            Full-Stack Portfolio Website
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            <strong>Industry-Standard.</strong> <strong>Free Tools Only.</strong> <strong>Proof of Engineering Skills.</strong>
          </p>
          <p className="text-lg text-gray-500 dark:text-gray-400">
            Building a working application (not a static page) that showcases data analytics projects and end-to-end engineering capabilities.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Project Status: Under Construction 🚀
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            This portfolio website is being built following the AGENTS.md roadmap.
            Features coming soon: admin dashboard, dynamic projects/blog, live dashboards, AI chatbot, contact system, and full CI/CD pipeline.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="https://github.com/PopGuyy/Portfolio"
              className="flex items-center justify-center space-x-2 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <Github size={20} />
              <span>View on GitHub</span>
            </Link>

            <button className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors cursor-not-allowed opacity-50">
              <Download size={20} />
              <span>Resume (coming soon)</span>
            </button>

            <Link
              href="mailto:portfolio@example.com"
              className="flex items-center justify-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Mail size={20} />
              <span>Contact</span>
            </Link>

            <Link
              href="#"
              className="flex items-center justify-center space-x-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors cursor-not-allowed opacity-50"
            >
              <FileText size={20} />
              <span>Documentation (coming soon)</span>
            </Link>
          </div>
        </div>

        <div className="text-sm text-gray-400 dark:text-gray-500 space-y-2">
          <p>Tech Stack: Next.js 15 + TypeScript + Tailwind CSS + shadcn/ui</p>
          <p>Free Tools Only: Vercel Hobby, PostgreSQL/Neon or Supabase, Resend, Turnstile</p>
          <p>Build Steps 1/8 complete — Next.js scaffolding</p>
        </div>
      </div>
    </div>
  )
}