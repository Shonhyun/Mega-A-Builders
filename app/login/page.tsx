"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Loader2 } from "lucide-react"

const DEMO_ACCOUNTS = [
  { email: "superadmin@gmail.com", password: "superadmin01", role: "Super Admin" },
  { email: "admin@gmail.com", password: "admin01", role: "Admin" },
  { email: "engineer1@gmail.com", password: "engineer01", role: "Engineer" },
  { email: "engineer2@gmail.com", password: "engineer02", role: "Engineer" },
]

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      await login(email, password)
      router.push("/dashboard")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed")
    } finally {
      setIsLoading(false)
    }
  }

  const quickLogin = async (e: string, p: string) => {
    setEmail(e)
    setPassword(p)
    setIsLoading(true)
    try {
      await login(e, p)
      router.push("/dashboard")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-background to-purple-50 dark:from-gray-900 dark:via-background dark:to-gray-800 p-4 sm:p-6 md:p-8">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-60 h-60 sm:w-80 sm:h-80 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-60 h-60 sm:w-80 sm:h-80 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="w-full max-w-md space-y-4 sm:space-y-6 md:space-y-8 relative z-10">
        <div className="text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/25 mb-2 sm:mb-4 hover-lift">
            <span className="text-2xl sm:text-3xl">🏗️</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
            MEGA A BUILDERS
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">Construction Management System</p>
        </div>

        <Card className="border-border backdrop-blur-sm bg-card/95 shadow-xl hover-lift">
          <CardHeader className="space-y-1 pb-4 sm:pb-6">
            <CardTitle className="text-xl sm:text-2xl font-bold">Welcome Back</CardTitle>
            <p className="text-xs sm:text-sm text-muted-foreground">Sign in to your account to continue</p>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-5">
            <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
              {error && (
                <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl bg-destructive/10 border border-destructive/30 animate-in fade-in slide-in-from-top-2 duration-300">
                  <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-destructive flex-shrink-0" />
                  <p className="text-xs sm:text-sm text-destructive font-medium">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-semibold text-foreground">Email Address</label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="h-11 sm:h-12 bg-background/50 border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm sm:text-base"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-semibold text-foreground">Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="h-11 sm:h-12 bg-background/50 border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm sm:text-base"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-11 sm:h-12 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all text-sm sm:text-base" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-border/50">
              <p className="text-xs font-semibold text-muted-foreground mb-3 sm:mb-4">Quick Login - Demo Accounts</p>
              <div className="grid grid-cols-1 gap-2 sm:gap-3">
                {DEMO_ACCOUNTS.map((acc, index) => (
                  <button
                    key={acc.email}
                    onClick={() => quickLogin(acc.email, acc.password)}
                    disabled={isLoading}
                    style={{ animationDelay: `${index * 50}ms` }}
                    className="group w-full text-left p-3 sm:p-4 rounded-xl bg-gradient-to-br from-background to-background/50 hover:from-primary/5 hover:to-primary/10 border border-border hover:border-primary/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover-lift"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-foreground text-xs sm:text-sm group-hover:text-primary transition-colors truncate">
                          {acc.role}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5 truncate">{acc.email}</div>
                      </div>
                      <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-all flex-shrink-0">
                        <span className="text-xs">→</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
