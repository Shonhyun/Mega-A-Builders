"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user?.role === "engineer") {
      router.push("/engineer/dashboard")
    } else if (user?.role === "super_admin") {
      router.push("/super-admin/dashboard")
    } else {
      router.push("/admin/dashboard")
    }
  }, [user, router])

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <Sidebar />
        <main className="md:ml-64 pt-20 md:pt-6 px-4 sm:px-5 md:px-6 lg:px-8 pb-8 sm:pb-12 max-w-[1920px] mx-auto">
          <DashboardHeader title="Redirecting..." />
        </main>
      </div>
    </ProtectedRoute>
  )
}
