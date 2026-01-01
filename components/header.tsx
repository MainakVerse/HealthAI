"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart, X, Mail, Lock, User, Github, LogOut, ChevronDown } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLoading } from "./loading-context"
// --- NextAuth Imports ---
import { signIn, signOut, useSession } from "next-auth/react"
import Image from "next/image"

export function Header() {
  const pathname = usePathname()
  const { isLoading } = useLoading()
  
  // Access session data
  const { data: session, status } = useSession()
  
  // Auth Modal State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin')
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)

  if (isLoading) return null

  const handleOpenAuth = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthMode(mode)
    setIsAuthModalOpen(true)
  }

  // Handle Google Login
  const handleGoogleLogin = async () => {
    await signIn("google", { callbackUrl: "/dashboard" }) // Redirect to dashboard after login
  }

  return (
    <>
      <header className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Heart className="h-6 w-6 text-medical-primary" />
              <span className="text-xl font-semibold text-foreground">HealthIQ</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link href="/detection" className={`transition-colors ${pathname === "/detection" ? "text-medical-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}>
                Detection
              </Link>
              <Link href="/body-systems" className={`transition-colors ${pathname === "/body-systems" ? "text-medical-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}>
                Body Systems
              </Link>
              <Link href="/find-doctors" className={`transition-colors ${pathname === "/find-doctors" ? "text-medical-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}>
                Find Doctors
              </Link>
              <Link href="/journals" className={`transition-colors ${pathname === "/journals" ? "text-medical-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}>
                Journals
              </Link>
            </nav>

            {/* --- Conditional Rendering based on Auth Status --- */}
            {status === "authenticated" && session?.user ? (
              <div className="relative">
                <button 
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-2 hover:bg-gray-100 rounded-full p-1 pr-3 transition-colors border border-gray-200"
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-medical-primary/10 relative">
                    {session.user.image ? (
                        <Image 
                            src={session.user.image} 
                            alt={session.user.name || "User"} 
                            fill 
                            className="object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-medical-primary font-bold">
                            {session.user.name?.charAt(0) || "U"}
                        </div>
                    )}
                  </div>
                  <span className="text-sm font-medium text-gray-700 hidden sm:block max-w-[100px] truncate">
                    {session.user.name?.split(' ')[0]}
                  </span>
                  <ChevronDown size={14} className="text-gray-400" />
                </button>

                {/* Dropdown Menu */}
                {isProfileMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-3 border-b border-gray-50">
                        <p className="text-sm font-bold text-gray-900 truncate">{session.user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{session.user.email}</p>
                    </div>
                    <Link href="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        Dashboard
                    </Link>
                    <Link href="/checkup" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        My Health
                    </Link>
                    <div className="border-t border-gray-50 my-1"></div>
                    <button 
                        onClick={() => signOut()}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                        <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Button variant="outline" size="sm" onClick={() => handleOpenAuth('signin')}>
                Sign In
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* --- Authentication Modal --- */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
           {/* Backdrop */}
           <div 
             className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" 
             onClick={() => setIsAuthModalOpen(false)}
           />

           {/* Modal Card */}
           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative z-10 animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
              
              <button 
                onClick={() => setIsAuthModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors z-20"
              >
                <X size={20} />
              </button>
              
              <div className="p-8 overflow-y-auto">
                 <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-medical-primary mb-4">
                       <Heart className="w-6 h-6 fill-current" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {authMode === 'signin' ? 'Welcome Back' : 'Create Account'}
                    </h2>
                    <p className="text-sm text-gray-500 mt-2">
                      {authMode === 'signin' ? 'Enter your details to access your health dashboard.' : 'Start your journey to better health today.'}
                    </p>
                 </div>

                 <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
                    <button 
                      onClick={() => setAuthMode('signin')}
                      className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all duration-200 ${authMode === 'signin' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      Sign In
                    </button>
                    <button 
                      onClick={() => setAuthMode('signup')}
                      className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all duration-200 ${authMode === 'signup' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      Sign Up
                    </button>
                 </div>

                 {/* Social Buttons (Moved to Top for Priority) */}
                 <div className="grid grid-cols-2 gap-3 mb-6">
                    <button 
                        onClick={handleGoogleLogin}
                        className="flex items-center justify-center gap-2 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors group"
                    >
                       <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                       <span className="text-sm font-bold text-gray-700">Google</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors group">
                       <Github size={20} className="text-gray-900 group-hover:scale-110 transition-transform" />
                       <span className="text-sm font-bold text-gray-700">GitHub</span>
                    </button>
                 </div>

                 <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
                    <div className="relative flex justify-center text-sm"><span className="px-4 bg-white text-gray-500 font-medium">Or email</span></div>
                 </div>

                 <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    {authMode === 'signup' && (
                      <div className="space-y-2 animate-in slide-in-from-top-2 duration-200">
                        <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Full Name</label>
                        <div className="relative group">
                           <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-medical-primary transition-colors" size={18} />
                           <input type="text" placeholder="John Doe" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-medical-primary/50 focus:border-medical-primary transition-all" />
                        </div>
                      </div>
                    )}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Email Address</label>
                      <div className="relative group">
                         <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-medical-primary transition-colors" size={18} />
                         <input type="email" placeholder="name@example.com" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-medical-primary/50 focus:border-medical-primary transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Password</label>
                        {authMode === 'signin' && (<a href="#" className="text-xs text-medical-primary hover:underline font-medium">Forgot?</a>)}
                      </div>
                      <div className="relative group">
                         <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-medical-primary transition-colors" size={18} />
                         <input type="password" placeholder="••••••••" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-medical-primary/50 focus:border-medical-primary transition-all" />
                      </div>
                    </div>
                    <Button className="w-full bg-[#004e89] hover:bg-[#003d6b] text-white py-6 rounded-xl font-bold text-base shadow-lg shadow-blue-900/10 mt-4 active:scale-[0.98] transition-all">
                       {authMode === 'signin' ? 'Sign In' : 'Create Account'}
                    </Button>
                 </form>
              </div>
           </div>
        </div>
      )}
    </>
  )
}