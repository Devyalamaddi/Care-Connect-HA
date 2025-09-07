"use client"
import { SignIn } from '@clerk/nextjs'
import { Logo } from "@/components/common/logo"
import { LanguageToggle } from "@/components/language/language-toggle"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/components/language/language-provider"

export default function AuthPage() {
  const router = useRouter()
  const { t } = useLanguage()

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900">
      {/* Back Button */}
      <button
        onClick={() => router.push("/")}
        className="absolute top-4 left-4 z-20 flex items-center px-3 py-1.5 rounded-md bg-white/80 dark:bg-slate-800/80 border border-gray-200 dark:border-gray-700 shadow hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors"
      >
        <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        <span className="font-medium text-gray-700 dark:text-gray-200">Back</span>
      </button>
      
      {/* Header */}
      <div className="text-center pt-8 mb-8">
        <div className="flex justify-between items-center mx-20 mb-8">
          <Logo size="lg" className="text-gray-900 dark:text-white" isLanding={false} />
          <LanguageToggle />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome to CareConnect
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Sign in to access your healthcare dashboard
        </p>
      </div>

      {/* Clerk Sign In Component */}
      <div className="flex justify-center items-center min-h-[60vh]">
        <SignIn 
          appearance={{
            elements: {
              formButtonPrimary: 
                "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300",
              card: "bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-gray-200 dark:border-slate-700 shadow-2xl",
              headerTitle: "text-gray-900 dark:text-white",
              headerSubtitle: "text-gray-600 dark:text-gray-400",
              socialButtonsBlockButton: "bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-600",
              formFieldInput: "bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white",
              footerActionLink: "text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
            }
          }}
          redirectUrl="/role-select"
          signUpUrl="/auth"
        />
      </div>
    </div>
  )
}