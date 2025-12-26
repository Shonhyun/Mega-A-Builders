"use client"

import { redirect } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Sidebar } from "@/components/sidebar"
import type { ReactNode } from "react"

export default function SuperAdminLayout({ children }: { children: ReactNode }) {
  const { user } = useAuth()

  if (!user) {
    redirect("/login")
  }

  if (user.role !== "super_admin") {
    redirect("/admin/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Sidebar />
      <main className="md:ml-64 pt-20 md:pt-6 px-4 sm:px-5 md:px-6 lg:px-8 pb-8 sm:pb-12 max-w-[1920px] mx-auto">
        {children}
      </main>
    </div>
  )
}
